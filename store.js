'use strict';

const products = [
  { id: 'ridge35', name: 'Рюкзак Гребень 35', category: 'packs', price: 8990, meta: '35 л · 940 г', color: 'Терракота',
    description: 'Рюкзак для маршрута с ночёвкой. Верх на скрутке даёт запас места для тёплого слоя, а боковые карманы держат бутылку под рукой.',
    specs: [['Объём', '35 л'], ['Вес', '940 г'], ['Материал', 'Нейлон рипстоп 420D']] },
  { id: 'rainline', name: 'Куртка Дождевая линия', category: 'clothes', price: 11990, meta: 'Мембрана 15 000 мм · 380 г', color: 'Мох',
    description: 'Внешний слой для затяжного дождя и ветра. Капюшон регулируется одной рукой, а карманы доступны с застёгнутым поясом рюкзака.',
    specs: [['Водостойкость', '15 000 мм'], ['Вес', '380 г'], ['Конструкция', 'Проклеенные швы']],
    sizes: ['XS','S','M','L','XL'], sizeGuide: 'Обхват груди: XS 84–90 см, S 90–96 см, M 96–102 см, L 102–108 см, XL 108–114 см.' },
  { id: 'thermos', name: 'Термос Привал', category: 'gear', price: 2490, meta: '500 мл · 285 г', color: 'Камень',
    description: 'Пол-литра горячего чая для привала. Крышку с петлёй удобно открывать в перчатках, а широкое горло легко промыть.',
    specs: [['Объём', '500 мл'], ['Вес', '285 г'], ['Материал', 'Нержавеющая сталь']] },
  { id: 'granite', name: 'Ботинки Гранит Mid', category: 'shoes', price: 13990, meta: 'Средняя посадка · 920 г / пара', color: 'Песок',
    description: 'Ботинки для каменистых троп с плотной фиксацией пятки и цепким протектором. Средняя высота поддерживает голеностоп на спусках.',
    specs: [['Вес пары', '920 г'], ['Верх', 'Нубук и нейлон'], ['Подошва', 'Резина, протектор 5 мм']],
    sizes: ['37','38','39','40','41','42','43','44','45'], sizeGuide: 'Длина стопы (см): 37 — 23,5, 38 — 24, 39 — 24,5, 40 — 25,5, 41 — 26, 42 — 26,5, 43 — 27,5, 44 — 28, 45 — 28,5.' },
  { id: 'daypack', name: 'Рюкзак Контур 18', category: 'packs', price: 5490, meta: '18 л · 520 г', color: 'Графит',
    description: 'Дневной рюкзак с сетчатыми карманами, эластичной стяжкой для куртки и внутренним отсеком для питьевой системы.',
    specs: [['Объём', '18 л'], ['Вес', '520 г'], ['Материал', 'Нейлон рипстоп 210D']] },
  { id: 'fleece', name: 'Флис Тёплый слой', category: 'clothes', price: 4990, meta: 'Полар 220 г/м² · 330 г', color: 'Глина',
    description: 'Флисовый пуловер для прохладного старта и вечера у палатки. Короткая молния позволяет выпустить тепло на подъёме.',
    specs: [['Плотность', '220 г/м²'], ['Вес', '330 г'], ['Состав', 'Полиэстер']],
    sizes: ['XS','S','M','L','XL'], sizeGuide: 'Обхват груди: XS 84–90 см, S 90–96 см, M 96–102 см, L 102–108 см, XL 108–114 см.' },
  { id: 'headlamp', name: 'Фонарь После света', category: 'gear', price: 3290, meta: '350 лм · 74 г', color: 'Графит / олива',
    description: 'Налобный фонарь для ранних сборов и возвращения в сумерках. Есть красный режим для лагеря и блокировка кнопки в рюкзаке.',
    specs: [['Яркость', '350 лм'], ['Вес', '74 г'], ['Зарядка', 'USB-C']] },
  { id: 'tent', name: 'Палатка Утро 2', category: 'camp', price: 15990, meta: '2 места · 2,1 кг', color: 'Лес',
    description: 'Двухместная палатка на двух дугах. В тамбуре помещаются рюкзаки и обувь, а сетчатый потолок помогает проветривать спальное место.',
    specs: [['Вместимость', '2 человека'], ['Вес комплекта', '2,1 кг'], ['Спальное место', '215 × 130 см']] },
];

const routeNames = { day: 'На тропу до заката', night: 'Утро в горах' };
const routeProducts = { day: ['daypack','rainline','thermos','granite'], night: ['ridge35','fleece','headlamp','tent'] };
const categoryNames = { packs: 'Рюкзаки', clothes: 'Одежда', shoes: 'Обувь', gear: 'Снаряжение', camp: 'Кемпинг' };
const sortModes = ['featured', 'price-up', 'price-down', 'name'];
const deliveryThreshold = 10000;
const find = (id) => products.find((product) => product.id === id);
const el = (selector) => document.querySelector(selector);
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const rubles = new Intl.NumberFormat('ru-RU', { style:'currency', currency:'RUB', maximumFractionDigits:0 });
const plural = new Intl.PluralRules('ru-RU');
const money = (value) => rubles.format(value);
const countLabel = (count) => `${count} ${{ one:'товар', few:'товара', many:'товаров', other:'товара' }[plural.select(count)]}`;
const image = (product, options = '') => {
  const [width, height] = products.indexOf(product) < 4 ? [720, 539] : [764, 508];
  return `<img src="./assets/${product.id}.webp" width="${width}" height="${height}" alt="${product.name}, цвет ${product.color.toLowerCase()}" ${options}>`;
};

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(`kromka-${key}`) || '[]');
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

function writeList(key, items) {
  try { localStorage.setItem(`kromka-${key}`, JSON.stringify(items)); } catch {}
}

function readView() {
  const params = new URLSearchParams(location.search);
  const category = params.get('category');
  const sort = params.get('sort');
  const route = params.get('route');
  return {
    category: Object.hasOwn(categoryNames, category) ? category : 'all',
    sort: sortModes.includes(sort) ? sort : 'featured',
    route: Object.hasOwn(routeNames, route) ? route : '',
    q: (params.get('q') || '').trim().slice(0,80),
    saved: params.has('saved'),
  };
}

let view = readView();
const saved = new Set(readList('saved').filter(find));
let cart = readList('cart').filter((item) => {
  if (!item || !find(item.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) return false;
  const product = find(item.id);
  return product.sizes ? product.sizes.includes(item.size) : item.size === '';
});
let currentProduct = null;
let cartMode = 'items';
let shipping = 'pickup';
let removedItem = null;
let toastTimer;

const productDialog = el('#product-dialog');
const cartDialog = el('#cart-dialog');
const searchDialog = el('#search-dialog');
const searchInput = el('#search-input');
const filters = el('#filters');
const list = el('#products');

function catalogUrl(product = currentProduct, anchor = location.hash, state = view) {
  const params = new URLSearchParams();
  if (state.category !== 'all') params.set('category', state.category);
  if (state.sort !== 'featured') params.set('sort', state.sort);
  if (state.route) params.set('route', state.route);
  if (state.q) params.set('q', state.q);
  if (state.saved) params.set('saved', '1');
  if (product) params.set('product', product.id);
  return `${params.size ? '?' + params : './'}${anchor}`;
}

function updateUrl() {
  try { history.replaceState(null, '', catalogUrl().replace(/^\.\//, location.pathname)); } catch {}
}

function setView(changes, scroll = false) {
  view = { ...view, ...changes };
  currentProduct = null;
  renderCatalog();
  if (scroll) {
    const target = catalogUrl(null, '#catalog').replace(/^\.\//, location.pathname);
    try { history.replaceState(null, '', target); } catch {}
    el('#catalog').scrollIntoView({ block:'start' });
    el('#catalog-title').focus({ preventScroll:true });
  } else updateUrl();
}

const resetView = (scroll = false) => setView({ category:'all', q:'', route:'', saved:false, sort:'featured' }, scroll);

function matchesSearch(product, query) {
  const normalize = (text) => text.toLocaleLowerCase('ru').replaceAll('ё','е');
  const text = normalize([product.name, categoryNames[product.category], product.color, product.meta].join(' '));
  return normalize(query).split(/\s+/).every((word) => text.includes(word));
}

function productHref(product) {
  return catalogUrl(product, '#catalog');
}

function favoriteButton(product) {
  const active = saved.has(product.id);
  return `<button class="icon-button favorite-button" type="button" data-action="favorite" data-id="${product.id}" aria-pressed="${active}" aria-label="Избранное: ${product.name}">${icon('heart')}</button>`;
}

function card(product) {
  const action = product.sizes ? 'size' : 'quick-add';
  const label = product.sizes ? 'Выбрать размер' : 'В корзину';
  return `<article class="product-card">
    <div class="product-media"><a href="${productHref(product)}" class="product-image-link" aria-label="Открыть товар: ${product.name}" data-product="${product.id}">${image(product, 'loading="lazy"')}</a>${favoriteButton(product)}</div>
    <p class="product-meta">${product.meta}</p>
    <h3><a href="${productHref(product)}" data-product="${product.id}">${product.name}</a></h3>
    <div class="product-price-row"><p class="product-price">${money(product.price)}</p><button class="quick-add" type="button" data-action="${action}" data-id="${product.id}" aria-label="${label}: ${product.name}">${product.sizes ? 'Размер' : 'В корзину'}</button></div>
  </article>`;
}

function renderCatalog() {
  const filtered = products.filter((product) =>
    (view.category === 'all' || product.category === view.category) &&
    (!view.route || routeProducts[view.route].includes(product.id)) &&
    (!view.saved || saved.has(product.id)) &&
    (!view.q || matchesSearch(product, view.q))
  );
  if (view.sort === 'price-up') filtered.sort((a,b) => a.price - b.price);
  if (view.sort === 'price-down') filtered.sort((a,b) => b.price - a.price);
  if (view.sort === 'name') filtered.sort((a,b) => a.name.localeCompare(b.name, 'ru'));
  el('#sort').value = view.sort;
  filters.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.category === view.category)));
  el('#catalog-title').textContent = view.saved ? 'Избранное' : 'Снаряжение';
  el('#catalog-count').textContent = countLabel(filtered.length);
  const labels = [view.q && `Поиск: «${view.q}»`, view.route && routeNames[view.route], view.saved && 'Сохранённое'].filter(Boolean);
  el('#view-notice').hidden = labels.length === 0;
  el('#view-label').textContent = labels.join(' / ');
  el('[data-action="saved"]').setAttribute('aria-pressed', String(view.saved));
  el('#saved-dot').hidden = saved.size === 0;
  list.innerHTML = filtered.length ? filtered.map(card).join('') : `<div class="empty"><h3>${view.saved && !saved.size ? 'Пока ничего не сохранено' : 'Подходящих товаров нет'}</h3><p>${view.saved && !saved.size ? 'Нажмите на сердечко в карточке, чтобы сохранить товар.' : 'Попробуйте изменить запрос или сбросить фильтры.'}</p><button type="button" data-action="reset" class="text-button">Вернуться ко всем товарам</button></div>`;
}

function announce(message) {
  clearTimeout(toastTimer);
  el('#toast').textContent = message;
  toastTimer = setTimeout(() => { el('#toast').textContent = ''; }, 3000);
}

function toggleSaved(id, button) {
  const product = find(id);
  if (!product) return;
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  writeList('saved', [...saved]);
  el('#saved-dot').hidden = saved.size === 0;
  const active = saved.has(id);
  document.querySelectorAll(`[data-action="favorite"][data-id="${id}"]`).forEach((target) => {
    target.setAttribute('aria-pressed', String(active));
    if (target.classList.contains('detail-favorite')) target.textContent = active ? 'Убрать из избранного' : 'В избранное';
  });
  if (view.saved) {
    renderCatalog();
    if (!button.closest('dialog')) (list.querySelector('[data-action="favorite"]') || el('[data-action="saved"]')).focus({ preventScroll:true });
  }
  announce(active ? 'Товар в избранном' : 'Товар убран из избранного');
}

function closeButton(name) {
  return `<button class="icon-button close-button" type="button" data-action="close" aria-label="Закрыть ${name}">${icon('close')}</button>`;
}

function renderProduct(product) {
  productDialog.innerHTML = `<div class="modal-heading"><h2 id="product-title">${product.name}</h2>${closeButton('карточку')}</div>
    <div class="detail-layout">
      ${image(product)}
      <div class="detail-body">
        <p>${product.description}</p><p class="product-price">${money(product.price)}</p>
        <dl class="specs"><div><dt>Цвет</dt><dd>${product.color}</dd></div>${product.specs.map(([label,value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        <form id="product-form" novalidate>
          ${product.sizes ? `<fieldset class="sizes" aria-describedby="size-guide size-error"><legend>Размер</legend><div class="size-buttons">${product.sizes.map((size) => `<label><input type="radio" name="size" value="${size}" required><span>${size}</span></label>`).join('')}</div></fieldset><p class="size-guide" id="size-guide">${product.sizeGuide}</p><p class="size-error" id="size-error" role="alert" hidden>Выберите размер.</p>` : ''}
          <button class="button dark" type="submit">Добавить в корзину</button>
        </form>
        <div class="detail-links"><button class="text-button detail-favorite" type="button" data-action="favorite" data-id="${product.id}" aria-pressed="${saved.has(product.id)}">${saved.has(product.id) ? 'Убрать из избранного' : 'В избранное'}</button></div>
      </div>
    </div>`;
}

function openProduct(id) {
  const product = find(id);
  if (!product) return;
  if (searchDialog.open) searchDialog.close();
  currentProduct = product;
  renderProduct(product);
  updateUrl();
  if (!productDialog.open) productDialog.showModal();
}

function openSearch() {
  searchInput.value = view.q;
  renderSuggestions();
  searchDialog.showModal();
  searchInput.focus();
}

function renderSuggestions() {
  const query = searchInput.value.trim();
  const results = query ? products.filter((item) => matchesSearch(item, query)).slice(0,4) : [];
  el('#search-suggestions').innerHTML = results.length
    ? results.map((product) => `<a class="search-suggestion" href="${productHref(product)}" data-product="${product.id}"><strong>${product.name}</strong><span>${money(product.price)}</span></a>`).join('')
    : `<p>${query ? 'Совпадений пока нет. Попробуйте другое название.' : 'Можно искать по названию, типу или цвету.'}</p>`;
}

function cartData() {
  return cart.reduce((total, item) => ({
    quantity: total.quantity + item.quantity,
    subtotal: total.subtotal + item.quantity * find(item.id).price,
  }), { quantity:0, subtotal:0 });
}

function saveCart() {
  writeList('cart', cart);
  const { quantity } = cartData();
  el('#bag-count').textContent = quantity;
  el('[data-action="cart"]').setAttribute('aria-label', `Корзина, ${countLabel(quantity)}`);
}

function addToCart(id, size = '') {
  const row = cart.find((item) => item.id === id && item.size === size);
  if (row?.quantity === 99) {
    announce('Достигнут предел количества для этой позиции');
    return false;
  }
  if (row) row.quantity++;
  else cart.push({ id, size, quantity:1 });
  saveCart();
  announce('Товар добавлен в корзину');
  return true;
}

function cartItem(item, index) {
  const product = find(item.id);
  return `<article class="cart-item">${image(product)}
    <div><h3>${product.name}</h3><p>${item.size ? `Размер ${item.size} · ` : ''}${money(product.price)} за шт.</p>
      <div class="stepper">
        <button type="button" data-action="decrease" data-index="${index}" aria-label="Уменьшить количество: ${product.name}" ${item.quantity === 1 ? 'disabled' : ''}>${icon('minus')}</button>
        <span aria-live="polite">${item.quantity}</span>
        <button type="button" data-action="increase" data-index="${index}" aria-label="Увеличить количество: ${product.name}" ${item.quantity === 99 ? 'disabled' : ''}>${icon('plus')}</button>
      </div>
      <button class="text-button" type="button" data-action="remove" data-index="${index}" aria-label="Удалить: ${product.name}">Удалить</button>
    </div><strong class="total-line">${money(product.price * item.quantity)}</strong>
  </article>`;
}

function renderCart() {
  const { subtotal } = cartData();
  const pickupPrice = subtotal >= deliveryThreshold ? 0 : 390;
  const courierPrice = 690;
  const total = subtotal + (shipping === 'courier' ? courierPrice : pickupPrice);
  const title = { items:'Корзина', checkout:'Демо-оформление', done:'Демо-заказ оформлен' }[cartMode];
  const heading = `<div class="modal-heading"><h2 id="cart-title">${title}</h2>${closeButton('корзину')}</div>`;
  if (cartMode === 'done') {
    cartDialog.innerHTML = heading + `<div class="confirmation">${icon('check')}<p>Вы прошли весь путь покупки. Данные не отправлялись, оплата не списывалась.</p><button type="button" class="button dark" data-action="continue">В каталог</button></div>`;
    return;
  }
  if (cartMode === 'checkout') {
    cartDialog.innerHTML = heading + `<p class="checkout-note">Это пробный заказ. Для него не нужны имя, адрес или данные карты.</p>
      <fieldset class="shipping"><legend>Способ доставки</legend>
        <label><input type="radio" name="shipping" value="pickup" ${shipping === 'pickup' ? 'checked' : ''}>Пункт выдачи<strong>${pickupPrice ? money(pickupPrice) : 'Бесплатно'}</strong></label>
        <label><input type="radio" name="shipping" value="courier" ${shipping === 'courier' ? 'checked' : ''}>Курьер<strong>${money(courierPrice)}</strong></label>
      </fieldset>
      <div class="cart-bottom"><p class="cart-total"><span>Товары</span><strong>${money(subtotal)}</strong></p>
        <p class="cart-total"><span>Итого</span><strong id="checkout-total" aria-live="polite">${money(total)}</strong></p>
        <button type="button" class="button dark" data-action="confirm">Подтвердить демо-заказ</button>
        <button type="button" class="text-button" data-action="back">Вернуться в корзину</button>
      </div>`;
    return;
  }
  const undo = removedItem ? `<div class="view-notice" role="status"><span>Товар удалён</span><button class="text-button" type="button" data-action="undo">Вернуть</button></div>` : '';
  cartDialog.innerHTML = heading + undo + (cart.length
    ? `<div class="cart-items">${cart.map(cartItem).join('')}</div>
       <div class="cart-bottom"><p class="delivery-note">Пункт выдачи: ${pickupPrice ? `${money(pickupPrice)}. До бесплатной доставки ${money(deliveryThreshold - subtotal)}.` : 'бесплатно.'} Курьер: ${money(courierPrice)}.</p>
       <p class="cart-total"><span>Товары</span><strong>${money(subtotal)}</strong></p><button type="button" class="button dark" data-action="checkout">К демо-оформлению</button></div>`
    : `<div class="empty"><h3>Корзина пуста</h3><p>Добавьте в неё снаряжение из каталога.</p><button type="button" class="text-button" data-action="continue">В каталог</button></div>`);
}

function openCart() {
  if (productDialog.open) productDialog.close();
  cartMode = 'items';
  renderCart();
  if (!cartDialog.open) cartDialog.showModal();
}

function changeCart(action, index) {
  const item = cart[index];
  if (action !== 'undo' && !item) return;
  if (action === 'increase' && item.quantity < 99) item.quantity++;
  if (action === 'decrease' && item.quantity > 1) item.quantity--;
  if (action === 'remove') {
    removedItem = cart.splice(index, 1)[0];
  }
  if (action === 'undo' && removedItem) {
    const existing = cart.find((row) => row.id === removedItem.id && row.size === removedItem.size);
    if (existing) existing.quantity = Math.min(99, existing.quantity + removedItem.quantity);
    else cart.push(removedItem);
    removedItem = null;
  }
  saveCart();
  renderCart();
  const next = cartDialog.querySelector(`[data-action="${action}"][data-index="${index}"]:not(:disabled)`) ||
    cartDialog.querySelector('[data-action="undo"], [data-action="checkout"], [data-action="continue"]');
  next?.focus({ preventScroll:true });
}

function setCartMode(mode) {
  cartMode = mode;
  renderCart();
  cartDialog.querySelector('.close-button').focus({ preventScroll:true });
}

const menu = el('.menu-toggle');
function setMenu(open) {
  el('#navigation').classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
el('#sort').addEventListener('change', (event) => setView({ sort:event.target.value }));
searchInput.addEventListener('input', renderSuggestions);
el('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  searchDialog.close();
  setView({ q, category:'all', saved:false, route:'' }, true);
});

productDialog.addEventListener('submit', (event) => {
  if (event.target.id !== 'product-form' || !currentProduct) return;
  event.preventDefault();
  const size = new FormData(event.target).get('size') || '';
  if (currentProduct.sizes && !currentProduct.sizes.includes(size)) {
    el('#size-error').hidden = false;
    productDialog.querySelector('input[name="size"]').focus();
    return;
  }
  if (addToCart(currentProduct.id, size)) openCart();
});
productDialog.addEventListener('change', (event) => {
  if (event.target.name === 'size') el('#size-error').hidden = true;
});
productDialog.addEventListener('close', () => {
  if (productDialog.open) return;
  currentProduct = null;
  updateUrl();
});
cartDialog.addEventListener('change', (event) => {
  if (event.target.name !== 'shipping') return;
  shipping = event.target.value;
  const { subtotal } = cartData();
  el('#checkout-total').textContent = money(subtotal + (shipping === 'courier' ? 690 : subtotal >= deliveryThreshold ? 0 : 390));
});

for (const dialog of [productDialog, searchDialog, cartDialog]) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('button, a');
  if (!trigger) return;
  const { action, id, category, product, route, index } = trigger.dataset;
  if (trigger.matches('#navigation a')) setMenu(false);
  if (trigger.tagName === 'A' && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
  if (trigger.matches('[data-catalog-link]')) { event.preventDefault(); resetView(true); }
  if (category) setView({ category });
  if (route) { event.preventDefault(); setView({ route, category:'all', q:'', saved:false },true); }
  if (product) { event.preventDefault(); openProduct(product); }
  if (trigger.matches('.perks a[href$="-info"]')) {
    const detail = document.getElementById(trigger.hash.slice(1));
    if (detail) detail.open = true;
  }
  switch (action) {
    case 'search': openSearch(); break;
    case 'cart': openCart(); break;
    case 'saved': setView({ saved:!view.saved, category:'all', q:'', route:'' },true); break;
    case 'reset': resetView(); break;
    case 'favorite': toggleSaved(id, trigger); break;
    case 'size': openProduct(id); break;
    case 'quick-add': addToCart(id); break;
    case 'close': trigger.closest('dialog')?.close(); break;
    case 'continue': cartDialog.close(); resetView(true); break;
    case 'checkout': if (cart.length) setCartMode('checkout'); break;
    case 'back': setCartMode('items'); break;
    case 'confirm':
      if (cart.length && cartMode === 'checkout') {
        cart = [];
        removedItem = null;
        shipping = 'pickup';
        saveCart();
        setCartMode('done');
      }
      break;
    case 'increase':
    case 'decrease':
    case 'remove':
    case 'undo': changeCart(action, Number(index)); break;
  }
});

function loadUrl() {
  view = readView();
  renderCatalog();
  const product = new URLSearchParams(location.search).get('product');
  if (find(product)) openProduct(product);
  else if (productDialog.open) productDialog.close();
}
window.addEventListener('popstate', loadUrl);
saveCart();
loadUrl();
