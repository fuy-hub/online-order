<?php
// 接收訂單、產生取餐號碼。資料存在 data/orders.php，
// 檔案第一行是 exit，所以直接用網址開啟也看不到顧客資料。
declare(strict_types=1);
ini_set('display_errors', '0');

const MAX_QTY = 20;
const FIRST_NUMBER = 101;
const GUARD = "<?php exit; ?>\n";
const DATA_DIR = __DIR__ . '/data';
const DATA_FILE = DATA_DIR . '/orders.php';

function reply(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

/** 菜單與前端共用 menu.js，價格一律以這裡讀到的為準 */
function menuItems(): array
{
    $source = (string) file_get_contents(__DIR__ . '/menu.js');
    $start = strpos($source, '[');
    $end = strrpos($source, ']');
    $groups = $start === false || $end === false
        ? null : json_decode(substr($source, $start, $end - $start + 1), true);
    if (!is_array($groups)) {
        throw new RuntimeException('menu.js 不是有效的 JSON');
    }
    return array_column(array_merge(...array_column($groups, 'items')), null, 'id');
}

/** 資料損壞時丟出例外，絕不當成空資料覆寫 */
function loadData(): array
{
    if (!file_exists(DATA_FILE)) {
        return ['next' => FIRST_NUMBER, 'orders' => []];
    }
    $raw = file_get_contents(DATA_FILE);
    $data = is_string($raw) && str_starts_with($raw, GUARD)
        ? json_decode(substr($raw, strlen(GUARD)), true) : null;
    if (!is_array($data) || !is_int($data['next'] ?? null) || !is_array($data['orders'] ?? null)) {
        throw new RuntimeException('data/orders.php 內容損壞');
    }
    return $data;
}

/** 先寫暫存檔再換名，中途失敗也不會弄壞原檔 */
function saveData(array $data): void
{
    $content = GUARD . json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    $temp = DATA_DIR . '/orders.tmp.php';
    if (file_put_contents($temp, $content) !== strlen($content) || !rename($temp, DATA_FILE)) {
        throw new RuntimeException('無法寫入 data/orders.php');
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reply(405, ['error' => '只接受 POST']);
}

$input = json_decode((string) file_get_contents('php://input'), true);
$input = is_array($input) ? $input : [];
$text = fn (string $key): string => is_string($input[$key] ?? null) ? trim($input[$key]) : '';

$name = $text('name');
$phone = $text('phone');
$token = $text('token');
if ($name === '' || mb_strlen($name) > 20) {
    reply(422, ['error' => '請填寫取餐人姓名（20 字以內）']);
}
if (!preg_match('/^0\d{8,9}$/D', (string) preg_replace('/[\s()-]/u', '', $phone))) {
    reply(422, ['error' => '電話需為 0 開頭的 9 或 10 碼數字']);
}
if (!preg_match('/^[a-z0-9]{8,40}$/D', $token)) {
    reply(422, ['error' => '訂單資料不完整，請重新整理頁面再試一次']);
}

try {
    $menu = menuItems();
    $items = [];
    $count = 0;
    $total = 0;
    foreach (is_array($input['items'] ?? null) ? $input['items'] : [] as $row) {
        $id = is_array($row) && is_string($row['id'] ?? null) ? $row['id'] : '';
        $qty = is_array($row) ? ($row['qty'] ?? null) : null;
        if (!isset($menu[$id]) || isset($items[$id]) || !is_int($qty) || $qty < 1 || $qty > MAX_QTY) {
            reply(422, ['error' => '餐點內容有誤，請重新整理頁面再試一次']);
        }
        $items[$id] = ['id' => $id, 'name' => $menu[$id]['name'], 'price' => $menu[$id]['price'], 'qty' => $qty];
        $count += $qty;
        $total += $menu[$id]['price'] * $qty;
    }
    if (!$items) {
        reply(422, ['error' => '還沒有點餐']);
    }

    if (!is_dir(DATA_DIR) && !mkdir(DATA_DIR) && !is_dir(DATA_DIR)) {
        throw new RuntimeException('無法建立 data 資料夾');
    }
    // 鎖住整段讀寫，兩人同時下單也不會拿到同一個號碼
    $lock = fopen(DATA_DIR . '/orders.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX)) {
        throw new RuntimeException('無法鎖定訂單資料');
    }

    $data = loadData();
    // 同一台購物車重送（例如網路逾時或兩個分頁）時，回傳原本那張訂單
    $order = null;
    foreach ($data['orders'] as $saved) {
        if (($saved['token'] ?? null) === $token) {
            $order = $saved;
            break;
        }
    }
    if ($order === null) {
        $order = [
            'number' => $data['next'],
            'status' => '待處理',
            'createdAt' => gmdate('Y-m-d\TH:i:s\Z'),
            'name' => $name,
            'phone' => $phone,
            'items' => array_values($items),
            'count' => $count,
            'total' => $total,
            'token' => $token,
        ];
        $data['next']++;
        $data['orders'][] = $order;
        saveData($data);
    }
    reply(200, ['number' => $order['number'], 'count' => $order['count'], 'total' => $order['total'], 'createdAt' => $order['createdAt']]);
} catch (Throwable $e) {
    error_log('[orders] ' . $e->getMessage());
    reply(500, ['error' => '店家系統無法儲存訂單，請直接向店員點餐']);
}
