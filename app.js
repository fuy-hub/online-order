(() => {
  'use strict';

  /* ---------- 插圖（內嵌 SVG，不需網路圖片） ---------- */
  const c = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const bowl = (rim, inside, food) => c(100, 65, 56, rim) + c(100, 65, 48, inside) + food;
  const egg = (x, y) =>
    `<ellipse cx="${x}" cy="${y}" rx="13" ry="16" fill="#fff6e6"/>` + c(x, y + 1, 8, '#f39a1e');
  const scallion = (...points) => points.map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="3" fill="none" stroke="#5fa843" stroke-width="2.4"/>`).join('');
  const noodles = (color) => [0, 1, 2, 3, 4].map((i) =>
    `<path d="M62 ${46 + i * 10}q19 -13 38 0t38 0" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`).join('');
  const cup = (liquid, extra) =>
    `<path d="M112 6l-10 34" stroke="#c4211c" stroke-width="7" stroke-linecap="round"/>
     <path d="M66 32h68l-9 84a6 6 0 0 1-6 5H81a6 6 0 0 1-6-5z" fill="#cfe2e8"/>
     <path d="M70 48h60l-7 64a4 4 0 0 1-4 4H81a4 4 0 0 1-4-4z" fill="${liquid}"/>${extra}`;
  const ice = `<g fill="#fff" opacity=".45"><rect x="80" y="54" width="17" height="17" rx="3" transform="rotate(-12 88 62)"/><rect x="102" y="60" width="17" height="17" rx="3" transform="rotate(16 110 68)"/></g>`;

  const ART = {
    pork: bowl('#c4211c', '#fffaf0',
      '<path d="M64 52q16-26 46-20t28 30q2 24-24 26t-38-6-12-30z" fill="#6f3316"/>' +
      '<g fill="#a65a2a"><rect x="80" y="44" width="13" height="10" rx="3"/><rect x="102" y="40" width="12" height="10" rx="3"/><rect x="92" y="60" width="14" height="10" rx="3"/><rect x="115" y="58" width="12" height="11" rx="3"/><rect x="76" y="64" width="11" height="9" rx="3"/></g>' +
      '<path d="M78 94a19 19 0 0 1 38 0z" fill="#ffd631"/>'),
    chicken: bowl('#2b1512', '#fffaf0',
      '<g stroke="#e8c084" stroke-width="8" stroke-linecap="round"><path d="M72 52l34-12M76 66l42-16M84 78l40-18M78 40l22-8"/></g>' +
      '<g fill="#b8692a"><circle cx="90" cy="54" r="3.5"/><circle cx="108" cy="62" r="3.5"/><circle cx="100" cy="42" r="3.5"/></g>' +
      scallion([82, 88], [96, 92], [112, 86])),
    chop: bowl('#2c6e5b', '#f3efe6',
      '<path d="M62 58q8-28 38-26t36 22-18 28-40 4-16-28z" fill="#b5651d"/>' +
      '<path d="M72 58q8-16 28-15t25 13" fill="none" stroke="#dc9547" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M70 92q10-12 22-3" fill="none" stroke="#4f9a3f" stroke-width="9" stroke-linecap="round"/>' + egg(116, 90)),
    beef: bowl('#e0a92c', '#8a3314',
      noodles('#f6dc9a') +
      '<g fill="#4f2212"><rect x="72" y="38" width="26" height="18" rx="5"/><rect x="104" y="46" width="25" height="18" rx="5"/><rect x="82" y="66" width="25" height="18" rx="5"/></g>' +
      scallion([116, 78], [124, 72], [112, 90], [98, 32])),
    sesame: bowl('#2c7a63', '#fff3d6',
      noodles('#e9c171') +
      '<path d="M78 58q10-20 28-14t16 20-22 15-22-21z" fill="#a86a2b"/>' +
      '<g stroke="#8fcb62" stroke-width="5" stroke-linecap="round"><path d="M90 48l24 12M88 58l22 12M100 44l16 12"/></g>'),
    danzai: bowl('#2b1512', '#e8b566',
      noodles('#fff0c4') +
      '<path d="M80 52q12-14 26-4t2 22-26 1-2-19z" fill="#7a3a18"/>' +
      '<path d="M112 54a15 15 0 1 1-4 24" fill="none" stroke="#f4805f" stroke-width="9" stroke-linecap="round"/>' +
      scallion([76, 80], [86, 90], [98, 94])),
    greens: bowl('#9fc3cf', '#e7efd5',
      '<g fill="none" stroke-linecap="round"><g stroke="#3f8f3a" stroke-width="12"><path d="M68 52q30-18 62 2M66 68q34-16 68 2M74 84q28-12 52 0"/></g><g stroke="#a9d77e" stroke-width="3"><path d="M72 52q28-14 54 2M70 68q32-12 60 2M78 84q24-8 44 0"/></g></g>' +
      '<g fill="#fff9e8"><circle cx="88" cy="60" r="4"/><circle cx="108" cy="76" r="4"/><circle cx="114" cy="56" r="4"/></g>'),
    braised: bowl('#f5b82e', '#fffaf0',
      '<g fill="#a9642c"><rect x="64" y="40" width="30" height="24" rx="5"/><rect x="74" y="70" width="30" height="24" rx="5"/></g><g fill="#c98a4b"><rect x="64" y="40" width="30" height="8" rx="4"/><rect x="74" y="70" width="30" height="8" rx="4"/></g>' +
      egg(114, 48) + egg(124, 78) + scallion([98, 62], [106, 100])),
    meatball: bowl('#c4211c', '#f3e3b8',
      [[82, 50], [114, 48], [98, 78], [124, 76]].map(([x, y]) => c(x, y, 14, '#b89a83') + c(x - 4, y - 4, 4, '#dcc6b4')).join('') +
      scallion([98, 58], [76, 74], [112, 94], [98, 34])),
    tea: cup('#a3431a', ice),
    lemon: cup('#c98a2a', ice +
      '<g transform="translate(126 38)"><circle r="17" fill="#f7d51d"/><circle r="13" fill="#fff6b8"/><path d="M0-12V12M-11-6L11 6M-11 6L11-6" stroke="#f7d51d" stroke-width="2.5"/></g>'),
    soy: cup('#fff3dc', ice.replace('#fff', '#e2c48f'))
  };

  /* ---------- 菜單 ---------- */
  const MENU = window.MENU; // 見 menu.js
  const ITEMS = new Map(MENU.flatMap((g) => g.items).map((item) => [item.id, item]));
  const MAX_QTY = 20;

  /* ---------- 資料存取 ---------- */
  // 瀏覽器只留購物車與最近的取餐號碼；姓名、電話與訂單都存在伺服器
  const newToken = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  const Store = {
    read(key) {
      try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
    },
    write(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* 存不了仍可繼續點餐 */ }
    },
    loadCart() {
      const saved = this.read('order.cart');
      if (!saved) return null;
      const rows = Array.isArray(saved) ? saved : saved.items;
      return {
        token: typeof saved.token === 'string' ? saved.token : '',
        items: (Array.isArray(rows) ? rows : []).filter((row) =>
          Array.isArray(row) && ITEMS.has(row[0]) && Number.isInteger(row[1]) && row[1] > 0 && row[1] <= MAX_QTY)
      };
    },
    async sendOrder(order) {
      const failed = '訂單沒有送出，你點的餐都還在。請確認網路後再按一次「提交訂單」。';
      if (location.protocol === 'file:') {
        throw new Error('直接開啟檔案無法下單，請改從網站伺服器（例如 http://localhost）開啟這個頁面。');
      }
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 10000);
      let response, body;
      try {
        response = await fetch('orders.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(order),
          signal: abort.signal
        });
        body = await response.json();
      } catch {
        throw new Error(failed);
      } finally {
        clearTimeout(timer);
      }
      if (!response.ok || !Number.isInteger(body?.number)) throw new Error(body?.error || failed);
      return body;
    }
  };
  // 舊版把含個資的訂單存在瀏覽器，這裡清掉
  try { localStorage.removeItem('order.orders'); } catch { /* 無法使用儲存空間 */ }

  /* ---------- 畫面 ---------- */
  const $ = (id) => document.getElementById(id);
  const money = (n) => '$' + n.toLocaleString('en-US');
  const restored = Store.loadCart();
  const cart = new Map(restored?.items);
  // 購物車內容每變一次就換一個 token，伺服器靠它認出重送的訂單
  let token = restored?.token || newToken();
  let sending = false;
  let cleared = []; // 最近一次「全部清除」的內容，供復原

  const totals = () => [...cart].reduce((sum, [id, qty]) => ({
    count: sum.count + qty, price: sum.price + ITEMS.get(id).price * qty
  }), { count: 0, price: 0 });

  $('tabs').innerHTML = MENU.map((g) => `<a href="#${g.id}">${g.label}</a>`).join('');
  $('menu').innerHTML = MENU.map((g) => `
    <section class="group ${g.id}" id="${g.id}" aria-labelledby="${g.id}-title">
      <h2 id="${g.id}-title">${g.label}</h2>
      <div class="dishes">${g.items.map((d) => `
        <article class="dish">
          <svg class="art" viewBox="38 3 124 124" aria-hidden="true">${ART[d.id]}</svg>
          <h3>${d.name}</h3>
          <div class="info">
            <p class="price">${money(d.price)}</p>
            <p class="dish-desc">${d.desc}</p>
            <p class="limit" data-limit="${d.id}" hidden>每單最多 ${MAX_QTY} 份</p>
          </div>
          <div class="dish-foot">
            <span class="tally" data-tally="${d.id}" aria-hidden="true"></span>
            <button type="button" class="add" data-add="${d.id}">加入</button>
          </div>
        </article>`).join('')}
      </div>
    </section>`).join('');

  /* 「正」字記號：依筆順一份一筆，五份一個字；只有新加的那一筆會動 */
  const STROKES = ['M3 4.5L21 3.6', 'M12 4.2L11.8 20', 'M12 11.6L19 11', 'M6.4 10.6L6.2 20', 'M1.8 20.6L22.4 19.8'];
  function drawTally(el, qty) {
    const before = Number(el.dataset.qty || 0);
    if (el.dataset.qty === String(qty)) return;
    const animate = 'qty' in el.dataset && qty > before;
    el.dataset.qty = qty;
    el.innerHTML = Array.from({ length: Math.ceil(qty / 5) }, (_, n) =>
      `<svg viewBox="0 0 24 24">${STROKES.slice(0, qty - n * 5).map((d, i) =>
        `<path d="${d}" pathLength="1"${animate && n * 5 + i >= before ? ' class="fresh"' : ''}/>`).join('')}</svg>`).join('');
  }

  function render() {
    const { count, price } = totals();

    document.querySelectorAll('[data-add]').forEach((button) => {
      const { name } = ITEMS.get(button.dataset.add);
      const qty = cart.get(button.dataset.add) || 0;
      const full = qty >= MAX_QTY;
      // 用 aria-disabled 而不是 disabled，鍵盤焦點才不會消失
      button.setAttribute('aria-disabled', String(full));
      button.textContent = full ? '已滿' : '加入';
      button.setAttribute('aria-label', full
        ? `已滿，${name}每單最多 ${MAX_QTY} 份` : `加入${name}${qty ? `，已點 ${qty} 份` : ''}`);
      document.querySelector(`[data-limit="${button.dataset.add}"]`).hidden = !full;
      drawTally(document.querySelector(`[data-tally="${button.dataset.add}"]`), qty);
    });

    $('lines').innerHTML = [...cart].map(([id, qty]) => {
      const { name, price: unit } = ITEMS.get(id);
      return `<li>
        <span class="line-name">${name}<small>${money(unit)}</small></span>
        <span class="stepper">
          <button type="button" data-step="-1" data-id="${id}" aria-label="${qty === 1 ? '移除' : '減少一份'}${name}">−</button>
          <output aria-label="${name}數量">${qty}</output>
          <button type="button" data-step="1" data-id="${id}" aria-label="增加一份${name}" aria-disabled="${qty >= MAX_QTY}">+</button>
        </span>
        <span class="line-sum">${money(unit * qty)}</span>
      </li>`;
    }).join('');

    $('empty').hidden = count > 0;
    $('clear').hidden = count === 0;
    $('undo').hidden = count > 0 || cleared.length === 0;
    $('submit').disabled = count === 0;
    $('count').textContent = `${count} 份`;
    $('total').textContent = money(price);
    $('bar-count').textContent = `${count} 份`;
    $('bar-total').textContent = money(price);
    updateBar();
  }

  function commit() {
    token = newToken();
    Store.write('order.cart', { token, items: [...cart] });
    render();
  }

  // 其他分頁改過購物車時，換成最新內容；有更新才回傳 true
  function syncCart() {
    const saved = Store.loadCart();
    if (sending || !saved || saved.token === token) return false;
    cart.clear();
    saved.items.forEach(([id, qty]) => cart.set(id, qty));
    token = saved.token;
    cleared = [];
    render();
    return true;
  }

  function setQty(id, qty) {
    if (sending) return;
    const { name } = ITEMS.get(id);
    if (qty > MAX_QTY) {
      $('status').textContent = `${name}最多 ${MAX_QTY} 份`;
      return;
    }
    cleared = [];
    if (qty > 0) cart.set(id, qty); else cart.delete(id);
    commit();
    const { count, price } = totals();
    $('status').textContent = `${name} ${qty} 份，共 ${count} 份，總計 ${price} 元`;
  }

  /* ---------- 點餐操作 ---------- */
  $('menu').addEventListener('click', (event) => {
    const button = event.target.closest('[data-add]');
    if (button) setQty(button.dataset.add, (cart.get(button.dataset.add) || 0) + 1);
  });

  $('lines').addEventListener('click', (event) => {
    const button = event.target.closest('[data-step]');
    if (!button) return;
    const { id, step } = button.dataset;
    setQty(id, cart.get(id) + Number(step));
    // 清單重畫後把鍵盤焦點放回原處
    const same = $('lines').querySelector(`[data-id="${id}"][data-step="${step}"]`);
    (same || $('cart')).focus({ preventScroll: true });
  });

  // 按鈕會在原位換成另一個：連按兩下或按住 Enter 時，不要讓後面幾下誤觸新按鈕
  let swappedAt = -Infinity;
  const tooSoon = () => performance.now() - swappedAt < 600;
  document.addEventListener('keydown', (event) => {
    if (event.repeat && event.key === 'Enter' && event.target.closest('#clear, #undo, #close')) event.preventDefault();
  });

  $('clear').addEventListener('click', () => {
    if (sending || tooSoon()) return;
    swappedAt = performance.now();
    cleared = [...cart];
    cart.clear();
    commit();
    $('status').textContent = '已全部清除，可以復原';
    $('undo').focus({ preventScroll: true });
  });

  $('undo').addEventListener('click', () => {
    if (sending || tooSoon()) return;
    swappedAt = performance.now();
    cleared.forEach(([id, qty]) => cart.set(id, qty));
    cleared = [];
    commit();
    const { count, price } = totals();
    $('status').textContent = `已復原，共 ${count} 份，總計 ${price} 元`;
    $('clear').focus({ preventScroll: true });
  });

  /* ---------- 表單與送出 ---------- */
  const RULES = {
    name: (v) => (v ? '' : '請填寫取餐人姓名'),
    phone: (v) => {
      if (!v) return '請填寫聯絡電話';
      return /^0\d{8,9}$/.test(v.replace(/[\s()-]/g, '')) ? '' : '電話需為 0 開頭的 9 或 10 碼數字';
    }
  };

  function validate(id) {
    const message = RULES[id]($(id).value.trim());
    $(id).setAttribute('aria-invalid', String(Boolean(message)));
    $(`${id}-error`).textContent = message;
    return !message;
  }

  Object.keys(RULES).forEach((id) => {
    $(id).addEventListener('blur', () => { if ($(id).value.trim()) validate(id); });
    $(id).addEventListener('input', () => { if ($(id).getAttribute('aria-invalid') === 'true') validate(id); });
  });

  function showFormError(message) {
    $('form-error').textContent = message;
    $('form-error').hidden = !message;
  }

  function setSending(on) {
    sending = on;
    $('submit').textContent = on ? '送出中…' : '提交訂單';
    $('submit').setAttribute('aria-disabled', String(on));
  }

  // 號碼留在頁首，關掉視窗或重新整理後仍看得到；隔天就不再顯示
  let last = Store.read('order.last');
  function renderLast() {
    const at = new Date(last?.at ?? NaN);
    const today = at.toDateString() === new Date().toDateString();
    $('last').hidden = !(today && Number.isInteger(last.number));
    if ($('last').hidden) return;
    $('last-number').textContent = `#${last.number}`;
    $('last-time').textContent = at.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false });
  }

  $('form').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    showFormError('');
    if (syncCart()) {
      showFormError('你在其他分頁改過或送出了這份餐點，這裡已更新。請確認內容後再送出。');
      return;
    }
    if (!cart.size) return;
    const invalid = Object.keys(RULES).filter((id) => !validate(id));
    if (invalid.length) { $(invalid[0]).focus(); return; }

    const name = $('name').value.trim();
    const sentToken = token;
    let order;
    setSending(true);
    try {
      order = await Store.sendOrder({
        token, name, phone: $('phone').value.trim(),
        items: [...cart].map(([id, qty]) => ({ id, qty }))
      });
    } catch (error) {
      showFormError(error.message);
      return;
    } finally {
      setSending(false);
    }

    last = { number: order.number, at: order.createdAt };
    Store.write('order.last', last);
    renderLast();
    $('ticket').textContent = `#${order.number}`;
    $('summary').textContent = `${name}，共 ${order.count} 份，總計 ${money(order.total)}`;
    $('form').reset();
    // 等待期間若有其他分頁改了購物車，就保留那份新的
    if ((Store.loadCart()?.token ?? sentToken) === sentToken) {
      cart.clear();
      commit();
    } else {
      syncCart();
    }
    swappedAt = performance.now();
    $('done').showModal();
  });

  $('close').addEventListener('click', () => { if (!tooSoon()) $('done').close(); });
  $('done').addEventListener('close', () => {
    $('menu').focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });

  /* ---------- 分類高亮與手機底部列 ---------- */
  let cartVisible = false;
  function updateBar() { $('cart-bar').hidden = cartVisible || cart.size === 0; }
  new IntersectionObserver(([entry]) => {
    cartVisible = entry.isIntersecting;
    updateBar();
  }, { rootMargin: '0px 0px -80px' }).observe($('cart'));

  const tabs = [...$('tabs').children];
  let picked = null; // 剛點的分類；使用者自己捲動或操作後才改回依位置判斷
  function markTab() {
    const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const passed = MENU.filter((g) => $(g.id).getBoundingClientRect().top < 120);
    const current = picked || (atEnd && innerWidth > 1080 ? MENU.at(-1) : passed.at(-1) || MENU[0]);
    tabs.forEach((tab, i) => {
      if (MENU[i] === current) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', markTab, { passive: true });
  ['wheel', 'touchmove', 'pointerdown', 'keydown'].forEach((type) =>
    addEventListener(type, () => { picked = null; }, { passive: true }));
  $('tabs').addEventListener('click', (event) => {
    const index = tabs.indexOf(event.target.closest('a'));
    if (index < 0) return;
    picked = MENU[index];
    markTab();
  });

  addEventListener('storage', (event) => {
    if (event.key === 'order.cart' || event.key === null) syncCart();
    if (event.key === 'order.last') { last = Store.read('order.last'); renderLast(); }
  });
  addEventListener('pageshow', (event) => { if (event.persisted) syncCart(); });

  // 舊格式的購物車沒有 token，補存一次
  if (restored && !restored.token) commit(); else render();
  renderLast();
  markTab();
})();
