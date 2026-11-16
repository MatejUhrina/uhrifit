const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const yearTarget = document.getElementById('year');
const CART_STORAGE_KEY = 'uhrifit-cart';

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

function readCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
    return Array.isArray(storedCart) ? storedCart : [];
  } catch {
    return [];
  }
}

function updateCartBadge() {
  const itemCount = readCart().reduce((total, item) => total + (Number(item.quantity) || 0), 0);
  document.querySelectorAll('.cart-count').forEach((badge) => {
    badge.textContent = String(itemCount);
  });
}

updateCartBadge();

const productTabs = document.querySelectorAll('.tab');
productTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    productTabs.forEach((button) => button.classList.remove('tab--active'));
    tab.classList.add('tab--active');
  });
});

const searchForm = document.querySelector('.search-form');
if (searchForm) {
  searchForm.addEventListener('submit', (event) => {
    const input = searchForm.querySelector('input');
    if (document.getElementById('product-grid')) {
      event.preventDefault();
      applyCatalogFilters();
      return;
    }

    if (!input || !input.value.trim()) {
      event.preventDefault();
      input.focus();
    }
  });
}

const productGrid = document.getElementById('product-grid');

if (productGrid) {
  const productCards = Array.from(productGrid.querySelectorAll('.catalog-product-card'));
  const searchInput = document.getElementById('header-search');
  const resultCount = document.getElementById('result-count');
  const emptyResults = document.getElementById('empty-results');
  const sortSelect = document.getElementById('sort-products');
  const priceMinInput = document.getElementById('price-min');
  const priceMaxInput = document.getElementById('price-max');
  const filterInputs = document.querySelectorAll('.filter-panel input[type="checkbox"]');
  const clearFiltersButton = document.getElementById('clear-filters');
  const toast = document.getElementById('cart-toast');
  let toastTimer;

  const query = new URLSearchParams(window.location.search).get('q');
  if (query && searchInput) {
    searchInput.value = query;
  }

  function selectedValues(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`), (input) => input.value);
  }

  function formatProductCount(count) {
    if (count === 1) return 'produkt';
    if (count > 1 && count < 5) return 'produkty';
    return 'produktov';
  }

  function applyCatalogFilters() {
    const searchTerm = searchInput ? searchInput.value.trim().toLocaleLowerCase('sk') : '';
    const categories = selectedValues('category');
    const goals = selectedValues('goal');
    const brands = selectedValues('brand');
    let minPrice = Number(priceMinInput.value);
    let maxPrice = Number(priceMaxInput.value);

    if (!Number.isFinite(minPrice)) minPrice = 0;
    if (!Number.isFinite(maxPrice)) maxPrice = 100;
    minPrice = Math.max(0, minPrice);
    maxPrice = Math.max(0, maxPrice);
    if (minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];

    const sortMode = sortSelect.value;
    const sortedCards = [...productCards].sort((first, second) => {
      if (sortMode === 'price-asc') return Number(first.dataset.price) - Number(second.dataset.price);
      if (sortMode === 'price-desc') return Number(second.dataset.price) - Number(first.dataset.price);
      if (sortMode === 'name') return first.dataset.name.localeCompare(second.dataset.name, 'sk');
      return Number(second.dataset.sales) - Number(first.dataset.sales);
    });

    sortedCards.forEach((card) => {
      const cardCategories = card.dataset.category.split(' ');
      const cardGoals = card.dataset.goals.split(' ');
      const cardName = `${card.dataset.name} ${card.dataset.category}`.toLocaleLowerCase('sk');
      const matchesSearch = !searchTerm || cardName.includes(searchTerm);
      const matchesCategory = !categories.length || categories.some((value) => cardCategories.includes(value));
      const matchesGoal = !goals.length || goals.some((value) => cardGoals.includes(value));
      const matchesBrand = !brands.length || brands.includes(card.dataset.brand);
      const price = Number(card.dataset.price);
      const matchesPrice = price >= minPrice && price <= maxPrice;

      card.hidden = !(matchesSearch && matchesCategory && matchesGoal && matchesBrand && matchesPrice);
      productGrid.append(card);
    });

    const visibleCount = productCards.filter((card) => !card.hidden).length;
    resultCount.textContent = `Zobrazených ${visibleCount} ${formatProductCount(visibleCount)}`;
    emptyResults.hidden = visibleCount > 0;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function addProductToCart(card) {
    const cart = readCart();
    const productId = card.dataset.id;
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity = (Number(existingItem.quantity) || 0) + 1;
    } else {
      cart.push({
        id: productId,
        name: card.dataset.name,
        price: Number(card.dataset.price),
        quantity: 1,
        imageClass: card.querySelector('.product-art').classList[1],
      });
    }

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      updateCartBadge();
      showToast(`${card.dataset.name} bol pridaný do košíka.`);
    } catch {
      showToast('Košík sa nepodarilo uložiť v tomto prehliadači.');
    }
  }

  filterInputs.forEach((input) => input.addEventListener('change', applyCatalogFilters));
  [searchInput, priceMinInput, priceMaxInput].forEach((input) => {
    input.addEventListener('input', applyCatalogFilters);
  });
  sortSelect.addEventListener('change', applyCatalogFilters);

  clearFiltersButton.addEventListener('click', () => {
    filterInputs.forEach((input) => { input.checked = false; });
    searchInput.value = '';
    priceMinInput.value = '0';
    priceMaxInput.value = '100';
    sortSelect.value = 'popular';
    applyCatalogFilters();
  });

  productGrid.addEventListener('click', (event) => {
    const addButton = event.target.closest('.add-to-cart');
    if (!addButton) return;
    addProductToCart(addButton.closest('.catalog-product-card'));
  });

  applyCatalogFilters();
}
