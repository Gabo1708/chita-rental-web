const WHATSAPP_NUMBER = '50588261680';
const products = window.CHITA_PRODUCTS || [];
const state = {
  category: 'Todos',
  search: '',
  cart: [],
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function currency(value) {
  return new Intl.NumberFormat('es-NI', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function getFilteredProducts() {
  return products.filter((product) => {
    const matchCategory = state.category === 'Todos' || product.category === state.category;
    const haystack = normalize(`${product.title} ${product.category}`);
    const matchSearch = haystack.includes(normalize(state.search));
    return matchCategory && matchSearch;
  });
}

function renderCategoryFilters() {
  const filterWrapper = $('#categoryFilters');
  const categories = ['Todos', ...new Set(products.map((product) => product.category))];
  filterWrapper.innerHTML = categories.map((category) => `
    <button class="filter-chip ${category === state.category ? 'is-active' : ''}" data-category="${category}">
      ${category}
    </button>
  `).join('');
}

function productCard(product) {
  const oldPrice = product.oldPrice ? `<span class="old-price">${currency(product.oldPrice)}</span>` : '';
  return `
    <article class="product-card" data-category="${product.category}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.title}" loading="lazy">
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h3>${product.title}</h3>
        <div class="product-price">${oldPrice}<strong>${currency(product.price)}</strong><small>/ día</small></div>
      </div>
      <button class="btn btn-outline add-to-cart" data-title="${product.title}">Agregar a cotización</button>
    </article>
  `;
}

function renderProducts() {
  const grid = $('#productGrid');
  const count = $('#productCount');
  const filtered = getFilteredProducts();
  count.textContent = `${filtered.length} equipos encontrados`;
  grid.innerHTML = filtered.length
    ? filtered.map(productCard).join('')
    : `<div class="empty-state">No encontré equipos con ese filtro. Probá con otra categoría o búsqueda.</div>`;
}

function renderFeaturedProducts() {
  const featuredGrid = $('#featuredGrid');
  const featured = products.slice(0, 8);
  featuredGrid.innerHTML = featured.map(productCard).join('');
}

function renderCart() {
  const list = $('#quoteList');
  const counter = $('#quoteCounter');
  const total = $('#quoteTotal');
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemsCount = state.cart.reduce((sum, item) => sum + item.qty, 0);

  counter.textContent = itemsCount;
  total.textContent = currency(subtotal);

  if (!state.cart.length) {
    list.innerHTML = `<p class="quote-empty">Todavía no agregaste equipos.</p>`;
    return;
  }

  list.innerHTML = state.cart.map((item) => `
    <article class="quote-item">
      <img src="${item.image}" alt="${item.title}">
      <div>
        <strong>${item.title}</strong>
        <span>${currency(item.price)} / día</span>
        <div class="qty-controls">
          <button aria-label="Quitar uno" data-action="decrease" data-title="${item.title}">−</button>
          <span>${item.qty}</span>
          <button aria-label="Agregar uno" data-action="increase" data-title="${item.title}">+</button>
        </div>
      </div>
      <button class="remove-item" aria-label="Eliminar producto" data-action="remove" data-title="${item.title}">×</button>
    </article>
  `).join('');
}

function addToCart(title) {
  const product = products.find((item) => item.title === title);
  if (!product) return;
  const existing = state.cart.find((item) => item.title === title);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }
  renderCart();
  openQuoteDrawer();
}

function updateCart(action, title) {
  const item = state.cart.find((cartItem) => cartItem.title === title);
  if (!item) return;

  if (action === 'increase') item.qty += 1;
  if (action === 'decrease') item.qty -= 1;
  if (action === 'remove' || item.qty <= 0) {
    state.cart = state.cart.filter((cartItem) => cartItem.title !== title);
  }
  renderCart();
}

function buildWhatsAppMessage(extra = '') {
  const lines = [
    'Hola Chita Rental, quiero consultar disponibilidad para estos equipos:',
    ...state.cart.map((item) => `• ${item.qty} x ${item.title} — ${currency(item.price)}/día`),
  ];
  if (extra) lines.push('', extra);
  if (!state.cart.length && !extra) {
    lines.push('Necesito información sobre alquiler de equipos audiovisuales.');
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function openQuoteDrawer() {
  $('#quoteDrawer').classList.add('is-open');
  $('#drawerOverlay').classList.add('is-open');
}

function closeQuoteDrawer() {
  $('#quoteDrawer').classList.remove('is-open');
  $('#drawerOverlay').classList.remove('is-open');
}

function initNavigation() {
  const header = $('.site-header');
  const nav = $('#mainNav');

  $('#menuToggle').addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });

  $$('#mainNav a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  });
}

function initEvents() {
  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('.add-to-cart');
    if (addButton) addToCart(addButton.dataset.title);

    const filterButton = event.target.closest('.filter-chip');
    if (filterButton) {
      state.category = filterButton.dataset.category;
      renderCategoryFilters();
      renderProducts();
    }

    const quoteAction = event.target.closest('[data-action]');
    if (quoteAction && quoteAction.dataset.title) {
      updateCart(quoteAction.dataset.action, quoteAction.dataset.title);
    }

    const categoryCard = event.target.closest('[data-jump-category]');
    if (categoryCard) {
      state.category = categoryCard.dataset.jumpCategory;
      state.search = '';
      $('#searchInput').value = '';
      renderCategoryFilters();
      renderProducts();
    }
  });

  $('#searchInput').addEventListener('input', (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  $('#openQuote').addEventListener('click', openQuoteDrawer);
  $('#closeQuote').addEventListener('click', closeQuoteDrawer);
  $('#drawerOverlay').addEventListener('click', closeQuoteDrawer);

  $('#sendQuote').addEventListener('click', () => {
    window.open(buildWhatsAppMessage(), '_blank', 'noopener');
  });

  $('#contactForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name')?.trim();
    const project = form.get('project')?.trim();
    const date = form.get('date')?.trim();
    const extra = `Mi nombre es ${name || 'cliente'}. Proyecto: ${project || 'por definir'}. Fecha tentativa: ${date || 'por definir'}.`;
    window.open(buildWhatsAppMessage(extra), '_blank', 'noopener');
  });
}

function setYear() {
  $('#currentYear').textContent = new Date().getFullYear();
}

function init() {
  renderCategoryFilters();
  renderFeaturedProducts();
  renderProducts();
  renderCart();
  initNavigation();
  initEvents();
  setYear();
}

document.addEventListener('DOMContentLoaded', init);
