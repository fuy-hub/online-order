// 菜單：頁面與 orders.php 共用，改這裡就好。
// 中括號內必須是標準 JSON（雙引號、最後一項不加逗號），否則無法下單。
window.MENU = [
  { "id": "rice", "label": "飯", "items": [
    { "id": "pork", "name": "滷肉飯", "price": 45, "desc": "手切五花慢滷，附一片黃蘿蔔" },
    { "id": "chicken", "name": "雞肉飯", "price": 50, "desc": "雞絲淋雞油，撒上油蔥酥" },
    { "id": "chop", "name": "排骨飯", "price": 95, "desc": "現炸排骨，附青菜與半顆滷蛋" }
  ] },
  { "id": "noodle", "label": "麵", "items": [
    { "id": "beef", "name": "紅燒牛肉麵", "price": 150, "desc": "牛腱切塊，湯頭微辣" },
    { "id": "sesame", "name": "麻醬麵", "price": 55, "desc": "乾拌細麵，附小黃瓜絲" },
    { "id": "danzai", "name": "擔仔麵", "price": 60, "desc": "肉燥、鮮蝦與清湯，小碗份量" }
  ] },
  { "id": "side", "label": "小菜與湯", "items": [
    { "id": "greens", "name": "燙青菜", "price": 40, "desc": "當日時蔬，拌蒜末醬油" },
    { "id": "braised", "name": "滷味拼盤", "price": 50, "desc": "滷豆腐兩塊、滷蛋一顆" },
    { "id": "meatball", "name": "貢丸湯", "price": 35, "desc": "豬肉貢丸四顆，撒蔥花" }
  ] },
  { "id": "drink", "label": "飲料", "items": [
    { "id": "tea", "name": "古早味紅茶", "price": 25, "desc": "決明子紅茶，固定甜度" },
    { "id": "lemon", "name": "冬瓜檸檬", "price": 45, "desc": "冬瓜茶加現榨檸檬汁" },
    { "id": "soy", "name": "冰豆漿", "price": 30, "desc": "非基改黃豆，微糖" }
  ] }
];
