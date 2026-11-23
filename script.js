const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const yearTarget = document.getElementById('year');
const CART_STORAGE_KEY = 'uhrifit-cart';

function createDemoProduct(id, name, price, rating, reviewCount, imageClass, packTitle, packDescription, shortDescription, description, composition, dosage, benefits, options = {}) {
  return {
    id,
    name,
    price,
    rating,
    reviewCount,
    imageClass,
    packClass: options.packClass || '',
    packTitle,
    packDescription,
    shortDescription,
    description,
    composition,
    dosage,
    benefits,
    type: options.type || 'Fitness produkt',
    badge: options.badge || '',
    flavors: options.flavors || [],
    variants: options.variants || [],
    defaultVariant: options.defaultVariant || '',
    reviews: options.reviews || [
      { author: 'Marek', title: 'Ukážková recenzia', text: 'Produkt sa mi používa jednoducho a dobre zapadá do môjho tréningového režimu.' },
      { author: 'Lucia', title: 'Demo hodnotenie', text: 'Prehľadné balenie a praktické použitie. Táto recenzia je ukážkový obsah.' },
    ],
  };
}

const DEMO_PRODUCTS = [
  createDemoProduct('whey-protein', 'Whey Protein', 24.9, 4.8, 128, 'product-art--whey', 'WHEY', 'PROTEIN · 1 KG', 'Srvátkový proteín pre doplnenie bielkovín po tréningu alebo počas dňa.', 'Ukážkový srvátkový proteín pre športovcov a aktívnych ľudí. Vhodný do nápoja aj do receptov; všetky informácie na tejto stránke sú ilustračné.', 'Srvátkový proteínový koncentrát, kakao, aróma a sladidlo. Presné zloženie je ukážkové.', 'Príklad dávkovania: jednu odmerku rozmiešajte vo vode alebo mlieku. Ide o ilustračný údaj, riaďte sa skutočným obalom produktu.', ['Ukážkový obsah bielkovín 23 g na porciu.', 'Jednoduché rozmiešanie v nápoji.', 'Vhodný do smoothie a ďalších receptov.'], {
    type: 'Srvátkový proteín', badge: 'Bestseller · ukážkový údaj', flavors: ['Čokoláda', 'Vanilka', 'Jahoda', 'Cookies'], defaultVariant: '1000g',
    variants: [{ id: '500g', label: '500 g', price: 14.9 }, { id: '1000g', label: '1000 g', price: 24.9 }, { id: '2000g', label: '2000 g', price: 44.9 }],
  }),
  createDemoProduct('creatine', 'Kreatín Monohydrát', 14.9, 4.7, 96, 'product-art--creatine', 'CREATINE', 'MONOHYDRATE · 300 G', 'Kreatín monohydrát ako ukážkový doplnok na podporu tréningového výkonu.', 'Ukážkový kreatín monohydrát v jednoduchej práškovej forme. Produktové informácie vrátane zloženia a dávkovania sú určené len na prezentáciu školského projektu.', 'Kreatín monohydrát. Zloženie je ukážkový údaj.', 'Príklad použitia: prášok rozmiešajte v nápoji podľa pokynov na obale. Údaj je ilustračný.', ['Jednozložkové ukážkové zloženie.', 'Jednoduché pridanie do nápoja.', 'Praktické balenie na doma aj do tašky.'], { type: 'Športová výživa', variants: [{ id: '300g', label: '300 g', price: 14.9 }, { id: '500g', label: '500 g', price: 21.9 }], defaultVariant: '300g' }),
  createDemoProduct('bcaa', 'BCAA 2:1:1', 16.9, 4.6, 29, 'product-art--bcaa', 'BCAA', '2:1:1 · 300 G', 'Aminokyselinový nápoj v praktickom práškovom balení.', 'Ukážková zmes aminokyselín s pomerom 2:1:1. Popis a údaje slúžia ako vzorový obsah detailu produktu.', 'L-leucín, L-izoleucín a L-valín v ukážkovom pomere 2:1:1; aróma a sladidlo.', 'Prášok rozmiešajte vo vode podľa ilustračného návodu na obale.', ['Prášková forma na prípravu nápoja.', 'Zrozumiteľne uvedený pomer aminokyselín.', 'Ukážkový produkt pre aktívny životný štýl.'], { type: 'Aminokyseliny', flavors: ['Citrón', 'Lesné ovocie'], variants: [{ id: '300g', label: '300 g', price: 16.9 }], defaultVariant: '300g' }),
  createDemoProduct('zma', 'ZMA', 13.9, 4.6, 27, 'product-art--zma', 'ZMA', 'MINERAL COMPLEX', 'Ukážkový komplex minerálov a vitamínov v kapsulách.', 'ZMA je v tomto projekte ukážkový doplnok. Text nepredstavuje zdravotné tvrdenie ani skutočné produktové označenie.', 'Horčík, zinok a vitamín B6. Presné množstvá a zloženie sú ilustračné.', 'Príklad dávkovania: riaďte sa informáciami uvedenými na skutočnom obale. Tento obsah je len demo.', ['Praktická forma kapsúl.', 'Zloženie zamerané na minerály.', 'Jasný a stručný ukážkový popis.'], { type: 'Vitamíny a minerály' }),
  createDemoProduct('omega-3', 'Omega-3', 12.9, 4.5, 52, 'product-art--omega', 'OMEGA-3', 'FISH OIL · 60 CAPS', 'Omega-3 v kapsulách ako ukážka doplnku pre každodennú rutinu.', 'Ukážkový produkt Omega-3 v kapsulovej forme. Všetky údaje o zložení a užívaní sú ilustračné a nenahrádzajú skutočný obal.', 'Rybí olej a obal kapsuly. Detailné zloženie je ukážkové.', 'Príklad použitia: užívať podľa údajov na skutočnom obale produktu.', ['Kapsulová forma.', 'Jednoduché zaradenie do dennej rutiny.', 'Ukážkové balenie so 60 kapsulami.'], { type: 'Doplnok výživy', packClass: 'product-pack--bottle' }),
  createDemoProduct('collagen', 'Kolagén', 15.9, 4.5, 33, 'product-art--collagen', 'COLLAGEN', 'JOINT & BEAUTY · 300 G', 'Kolagénový prášok ako ukážka doplnku do nápoja.', 'Ilustračný popis kolagénového produktu pre katalóg UhriFit. Zloženie a vlastnosti sú ukážkové.', 'Hydrolyzovaný kolagénový peptid, aróma. Údaje sú ilustračné.', 'Prášok rozmiešajte v nápoji podľa pokynov na skutočnom obale.', ['Jednoduchá prášková forma.', 'Možnosť primiešania do nápoja.', 'Ukážkové balenie s hmotnosťou 300 g.'], { type: 'Doplnok výživy', flavors: ['Neutrálna', 'Lesné ovocie'], variants: [{ id: '300g', label: '300 g', price: 15.9 }], defaultVariant: '300g' }),
  createDemoProduct('preworkout', 'Predtréningovka', 21.9, 4.7, 41, 'product-art--preworkout', 'PREWORKOUT', 'ENERGY & FOCUS', 'Predtréningová zmes v prášku pre tréningovú rutinu.', 'Ukážkový predtréningový produkt. Informácie o účinkoch, zložení a použití sú ilustračné.', 'Kofeín, beta-alanín, aróma a ďalšie zložky; presné hodnoty sú ukážkové.', 'Použitie a množstvo sa v reálnom produkte riadi údajmi na obale. Tento text je len demo.', ['Prášok na prípravu nápoja.', 'Ukážkový mix predtréningových zložiek.', 'Dostupný vo viacerých ukážkových príchutiach.'], { type: 'Predtréningový doplnok', flavors: ['Citrón', 'Červené ovocie'], variants: [{ id: '300g', label: '300 g', price: 21.9 }], defaultVariant: '300g' }),
  createDemoProduct('shaker', 'Šejker UhriFit', 9.9, 4.4, 18, 'product-art--shaker', 'SHAKER', '700 ML', 'Opakovane použiteľný šejker na prípravu nápojov.', 'Ukážkové fitness príslušenstvo na miešanie nápojov. Materiál a technické parametre v tomto školskom projekte sú ilustračné.', 'Plastové telo, uzáver a miešacia vložka. Presný materiál je ukážkový údaj.', 'Pred prvým použitím umyte. Ďalšie pokyny sú ilustračné.', ['Objem 700 ml podľa ukážkového označenia.', 'Uzáver vhodný na prenášanie.', 'Doplnok na prípravu nápojov.'], { type: 'Fitness príslušenstvo', packClass: 'product-pack--shaker' }),
];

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

function addItemToCart(product, quantity = 1, options = {}) {
  const cart = readCart();
  const existingItem = cart.find((item) =>
    item.id === product.id && item.flavor === options.flavor && item.variant === options.variant
  );

  if (existingItem) {
    existingItem.quantity = (Number(existingItem.quantity) || 0) + quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageClass: product.imageClass,
      ...(options.flavor ? { flavor: options.flavor } : {}),
      ...(options.variant ? { variant: options.variant } : {}),
    });
  }

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
    return true;
  } catch {
    return false;
  }
}

updateCartBadge();

window.addEventListener('storage', (event) => {
  if (event.key === CART_STORAGE_KEY) updateCartBadge();
});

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
    const added = addItemToCart({
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      imageClass: card.querySelector('.product-art').classList[1],
    });

    if (added) {
      showToast(`${card.dataset.name} bol pridaný do košíka.`);
    } else {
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

const productDetail = document.querySelector('[data-product-detail]');

if (productDetail) {
  const productId = new URLSearchParams(window.location.search).get('id') || 'whey-protein';
  const product = DEMO_PRODUCTS.find((item) => item.id === productId);
  const notFoundMessage = document.getElementById('product-not-found');

  if (!product) {
    notFoundMessage.hidden = false;
    productDetail.querySelectorAll('.product-overview, .detail-information, .related-products').forEach((section) => {
      section.hidden = true;
    });
  } else {
    let selectedFlavor = product.flavors[0] || '';
    let selectedVariant = product.variants.find((variant) => variant.id === product.defaultVariant) || product.variants[0] || null;
    let selectedPrice = selectedVariant ? selectedVariant.price : product.price;

    const title = document.getElementById('product-title');
    const breadcrumb = document.getElementById('product-breadcrumb');
    const visual = document.getElementById('detail-visual');
    const price = document.getElementById('product-price');
    const flavorOptions = document.getElementById('flavor-options');
    const variantOptions = document.getElementById('variant-options');
    const quantityInput = document.getElementById('product-quantity');
    const addButton = document.getElementById('detail-add-to-cart');
    const toast = document.getElementById('cart-toast');
    let toastTimer;

    function formatPrice(value) {
      return new Intl.NumberFormat('sk-SK', { style: 'currency', currency: 'EUR' }).format(value);
    }

    function renderProductPack(target, sampleProduct) {
      target.className = `${target.classList.contains('detail-visual') ? 'detail-visual ' : ''}product-art ${sampleProduct.imageClass}`;
      target.setAttribute('aria-label', `Ukážkový obal produktu ${sampleProduct.name}`);
      const pack = target.querySelector('.product-pack');
      pack.className = `product-pack ${sampleProduct.packClass}`.trim();
      pack.querySelector('strong').textContent = sampleProduct.packTitle;
      pack.querySelector('small').textContent = sampleProduct.packDescription;
    }

    function showDetailToast(message) {
      toast.textContent = message;
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
    }

    function createOptionButtons(container, options, selectedValue, onSelect, isVariant = false) {
      container.replaceChildren();
      options.forEach((option) => {
        const button = document.createElement('button');
        const value = isVariant ? option.id : option;
        button.type = 'button';
        button.className = `${isVariant ? 'variant-option' : 'choice-option'}${value === selectedValue ? ' is-selected' : ''}`;
        button.setAttribute('aria-pressed', String(value === selectedValue));
        button.textContent = isVariant ? `${option.label} · ${formatPrice(option.price)}` : option;
        button.addEventListener('click', () => onSelect(option, value));
        container.append(button);
      });
    }

    function setSelectedVisual(viewName, button) {
      visual.dataset.view = viewName;
      document.querySelectorAll('.detail-thumbnail').forEach((thumbnail) => {
        const selected = thumbnail === button;
        thumbnail.classList.toggle('is-selected', selected);
        thumbnail.setAttribute('aria-pressed', String(selected));
      });
      document.getElementById('gallery-caption').textContent = button.dataset.caption;
    }

    function buildGallery() {
      renderProductPack(visual, product);
      const thumbnails = document.getElementById('detail-thumbnails');
      const views = [
        { id: 'front', caption: 'Predná strana' },
        { id: 'label', caption: 'Detail etikety' },
        { id: 'package', caption: 'Balenie produktu' },
      ];

      views.forEach((view, index) => {
        const button = document.createElement('button');
        const preview = document.createElement('div');
        const previewPack = visual.querySelector('.product-pack').cloneNode(true);
        button.type = 'button';
        button.className = `detail-thumbnail${index === 0 ? ' is-selected' : ''}`;
        button.dataset.view = view.id;
        button.dataset.caption = view.caption;
        button.setAttribute('aria-label', view.caption);
        button.setAttribute('aria-pressed', String(index === 0));
        preview.className = `product-art detail-thumbnail__art ${product.imageClass}`;
        preview.append(previewPack);
        button.append(preview);
        button.addEventListener('click', () => setSelectedVisual(view.id, button));
        thumbnails.append(button);
      });
    }

    function renderRelatedProducts() {
      const relatedGrid = document.getElementById('related-product-grid');
      DEMO_PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4).forEach((item) => {
        const card = document.createElement('article');
        const link = document.createElement('a');
        const art = document.createElement('div');
        const pack = document.createElement('div');
        const brand = document.createElement('span');
        const cap = document.createElement('span');
        const packTitle = document.createElement('strong');
        const packDescription = document.createElement('small');
        const name = document.createElement('h3');
        const productPrice = document.createElement('strong');

        card.className = 'related-product-card';
        link.href = `produkt.html?id=${encodeURIComponent(item.id)}`;
        link.setAttribute('aria-label', `Detail produktu ${item.name}`);
        art.className = `product-art ${item.imageClass}`;
        pack.className = `product-pack ${item.packClass}`.trim();
        cap.className = 'product-pack__cap';
        brand.className = 'product-pack__brand';
        brand.textContent = 'UHRIFIT';
        packTitle.textContent = item.packTitle;
        packDescription.textContent = item.packDescription;
        name.textContent = item.name;
        productPrice.textContent = formatPrice(item.price);
        pack.append(cap, brand, packTitle, packDescription);
        art.append(pack);
        link.append(art, name, productPrice);
        card.append(link);
        relatedGrid.append(card);
      });
    }

    title.textContent = product.name;
    breadcrumb.textContent = product.name;
    document.title = `${product.name} | UhriFit`;
    document.getElementById('product-badge').textContent = product.badge || 'Ukážkový produkt';
    document.getElementById('product-rating').textContent = product.rating.toLocaleString('sk-SK');
    document.getElementById('product-review-count').textContent = `(${product.reviewCount} ukážkových hodnotení)`;
    document.getElementById('product-short-description').textContent = product.shortDescription;
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-composition').textContent = product.composition;
    document.getElementById('product-dosage').textContent = product.dosage;
    document.getElementById('product-type').textContent = product.type;
    document.getElementById('availability-label').textContent = 'Dostupnosť: ukážkový údaj';
    price.textContent = formatPrice(selectedPrice);

    const benefitItems = product.benefits.map((benefit) => {
      const item = document.createElement('li');
      item.textContent = benefit;
      return item;
    });
    document.getElementById('product-benefits').replaceChildren(...benefitItems.map((item) => item.cloneNode(true)));
    document.getElementById('product-benefits-expanded').replaceChildren(...benefitItems);

    flavorOptions.hidden = product.flavors.length === 0;
    if (product.flavors.length) {
      const flavorContainer = document.getElementById('flavor-list');
      const renderFlavors = () => createOptionButtons(flavorContainer, product.flavors, selectedFlavor, (flavor) => {
        selectedFlavor = flavor;
        renderFlavors();
      });
      renderFlavors();
    }

    variantOptions.hidden = product.variants.length === 0;
    if (product.variants.length) {
      const variantsContainer = document.getElementById('variant-list');
      const renderVariants = () => createOptionButtons(variantsContainer, product.variants, selectedVariant.id, (variant) => {
        selectedVariant = variant;
        selectedPrice = variant.price;
        price.textContent = formatPrice(selectedPrice);
        renderVariants();
      }, true);
      renderVariants();
    }

    buildGallery();
    renderRelatedProducts();

    document.querySelectorAll('.detail-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.detail-tab').forEach((candidate) => {
          const active = candidate === tab;
          candidate.classList.toggle('is-active', active);
          candidate.setAttribute('aria-selected', String(active));
          candidate.tabIndex = active ? 0 : -1;
        });
        document.querySelectorAll('.detail-panel').forEach((panel) => {
          panel.hidden = panel.id !== tab.getAttribute('aria-controls');
          panel.classList.toggle('is-active', !panel.hidden);
        });
      });
    });

    document.getElementById('quantity-decrease').addEventListener('click', () => {
      quantityInput.value = String(Math.max(1, Number(quantityInput.value) - 1));
    });
    document.getElementById('quantity-increase').addEventListener('click', () => {
      quantityInput.value = String(Math.min(99, Number(quantityInput.value) + 1));
    });
    quantityInput.addEventListener('change', () => {
      quantityInput.value = String(Math.min(99, Math.max(1, Number(quantityInput.value) || 1)));
    });

    addButton.addEventListener('click', () => {
      const quantity = Math.min(99, Math.max(1, Number(quantityInput.value) || 1));
      quantityInput.value = String(quantity);
      const added = addItemToCart({ ...product, price: selectedPrice }, quantity, {
        flavor: selectedFlavor,
        variant: selectedVariant ? selectedVariant.id : '',
      });
      showDetailToast(added ? `${product.name} bol pridaný do košíka.` : 'Košík sa nepodarilo uložiť v tomto prehliadači.');
    });

    product.reviews.forEach((review) => {
      const article = document.createElement('article');
      const heading = document.createElement('h3');
      const text = document.createElement('p');
      const author = document.createElement('span');
      article.className = 'review-item';
      heading.textContent = review.title;
      text.textContent = review.text;
      author.textContent = `${review.author} · ukážková recenzia`;
      article.append(heading, text, author);
      document.getElementById('product-reviews').append(article);
    });
  }
}

const cartPage = document.querySelector('[data-cart-page]');

if (cartPage) {
  const cartLines = document.getElementById('cart-lines');
  const emptyState = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');
  const itemCountLabel = document.getElementById('cart-item-count');
  const subtotalLabel = document.getElementById('cart-subtotal');
  const shippingLabel = document.getElementById('cart-shipping');
  const shippingNote = document.getElementById('cart-shipping-note');
  const totalLabel = document.getElementById('cart-total');
  const checkoutButton = document.getElementById('continue-to-order');
  const checkoutNotice = document.getElementById('checkout-notice');
  const toast = document.getElementById('cart-toast');
  let toastTimer;

  function formatCartPrice(value) {
    return new Intl.NumberFormat('sk-SK', { style: 'currency', currency: 'EUR' }).format(value);
  }

  function formatItemCount(count) {
    if (count === 1) return '1 položka';
    if (count > 1 && count < 5) return `${count} položky`;
    return `${count} položiek`;
  }

  function createCartArt(item, product) {
    const art = document.createElement('div');
    const pack = document.createElement('div');
    const cap = document.createElement('span');
    const brand = document.createElement('span');
    const title = document.createElement('strong');
    const description = document.createElement('small');

    art.className = `product-art cart-line__art ${product ? product.imageClass : item.imageClass || 'product-art--whey'}`;
    art.setAttribute('aria-hidden', 'true');
    pack.className = `product-pack ${product ? product.packClass : ''}`.trim();
    cap.className = 'product-pack__cap';
    brand.className = 'product-pack__brand';
    brand.textContent = 'UHRIFIT';
    title.textContent = product ? product.packTitle : item.name;
    description.textContent = product ? product.packDescription : '';
    pack.append(cap, brand, title, description);
    art.append(pack);
    return art;
  }

  function renderCartLine(item, index) {
    const product = DEMO_PRODUCTS.find((entry) => entry.id === item.id);
    const row = document.createElement('article');
    const description = document.createElement('div');
    const heading = document.createElement('h3');
    const variantLabel = document.createElement('p');
    const unitPrice = document.createElement('span');
    const controls = document.createElement('div');
    const total = document.createElement('strong');
    const quantity = document.createElement('div');
    const decrease = document.createElement('button');
    const quantityValue = document.createElement('output');
    const increase = document.createElement('button');
    const remove = document.createElement('button');
    const selectedVariant = product && product.variants.find((variant) => variant.id === item.variant);
    const variantDetails = [];

    if (item.flavor) variantDetails.push(`Príchuť: ${item.flavor}`);
    if (selectedVariant) variantDetails.push(`Balenie: ${selectedVariant.label}`);
    else if (item.variant) variantDetails.push(`Balenie: ${item.variant}`);
    if (!variantDetails.length) variantDetails.push('Základný variant');

    row.className = 'cart-line';
    row.dataset.cartIndex = String(index);
    description.className = 'cart-line__description';
    heading.textContent = item.name || (product && product.name) || 'Produkt';
    variantLabel.className = 'cart-line__variant';
    variantLabel.textContent = variantDetails.join(' · ');
    unitPrice.className = 'cart-line__unit-price';
    unitPrice.textContent = `Cena za kus: ${formatCartPrice(Number(item.price) || 0)}`;
    description.append(heading, variantLabel, unitPrice);

    controls.className = 'cart-line__controls';
    total.className = 'cart-line__total';
    total.textContent = formatCartPrice((Number(item.price) || 0) * (Number(item.quantity) || 0));
    quantity.className = 'cart-quantity';
    quantity.setAttribute('aria-label', `Množstvo produktu ${heading.textContent}`);
    decrease.type = 'button';
    decrease.dataset.cartAction = 'decrease';
    decrease.dataset.cartIndex = String(index);
    decrease.setAttribute('aria-label', `Znížiť množstvo produktu ${heading.textContent}`);
    decrease.textContent = '−';
    quantityValue.textContent = String(item.quantity);
    quantityValue.setAttribute('aria-label', 'Počet kusov');
    increase.type = 'button';
    increase.dataset.cartAction = 'increase';
    increase.dataset.cartIndex = String(index);
    increase.setAttribute('aria-label', `Zvýšiť množstvo produktu ${heading.textContent}`);
    increase.textContent = '+';
    quantity.append(decrease, quantityValue, increase);

    remove.type = 'button';
    remove.className = 'cart-remove';
    remove.dataset.cartAction = 'remove';
    remove.dataset.cartIndex = String(index);
    remove.textContent = 'Odstrániť';
    controls.append(total, quantity, remove);
    row.append(createCartArt(item, product), description, controls);
    return row;
  }

  function renderCart() {
    const items = readCart().filter((item) => item && typeof item === 'object' && item.id && Number(item.quantity) > 0);
    const totalQuantity = items.reduce((total, item) => total + Number(item.quantity), 0);
    const subtotal = items.reduce((total, item) => total + (Number(item.price) || 0) * Number(item.quantity), 0);
    const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 4.9;

    cartLines.replaceChildren(...items.map(renderCartLine));
    itemCountLabel.textContent = formatItemCount(totalQuantity);
    subtotalLabel.textContent = formatCartPrice(subtotal);
    shippingLabel.textContent = formatCartPrice(shipping);
    totalLabel.textContent = formatCartPrice(subtotal + shipping);
    shippingNote.textContent = subtotal >= 50
      ? 'Doprava zadarmo od 50 € (ukážková hranica).'
      : 'Ukážková doprava 4,90 €; pri nákupe od 50 € je zadarmo.';
    emptyState.hidden = items.length > 0;
    summary.hidden = items.length === 0;
    updateCartBadge();
  }

  function saveCart(items) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      renderCart();
      return true;
    } catch {
      toast.textContent = 'Zmenu košíka sa nepodarilo uložiť v tomto prehliadači.';
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
      return false;
    }
  }

  cartLines.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cart-action]');
    if (!button) return;

    const items = readCart();
    const index = Number(button.dataset.cartIndex);
    const item = items[index];
    if (!item) return;

    if (button.dataset.cartAction === 'remove') {
      items.splice(index, 1);
    } else if (button.dataset.cartAction === 'increase') {
      item.quantity = Math.min(99, (Number(item.quantity) || 1) + 1);
    } else if (button.dataset.cartAction === 'decrease') {
      item.quantity = Math.max(1, (Number(item.quantity) || 1) - 1);
    }

    saveCart(items);
  });

  checkoutButton.addEventListener('click', () => {
    checkoutNotice.hidden = false;
    checkoutNotice.focus();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === CART_STORAGE_KEY) renderCart();
  });

  renderCart();
}

const demoContactForm = document.getElementById('demo-contact-form');

if (demoContactForm) {
  demoContactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const notice = document.getElementById('contact-form-notice');
    if (notice) {
      notice.hidden = false;
      notice.focus();
    }
  });
}

const accountPage = document.querySelector('.account-page');

if (accountPage) {
  const tabs = document.querySelectorAll('.account-tab');
  const loginPanel = document.getElementById('login-panel');
  const registerPanel = document.getElementById('register-panel');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function switchAccountPanel(tab) {
    const targetId = tab.getAttribute('aria-controls');
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    [loginPanel, registerPanel].forEach((panel) => {
      const active = panel.id === targetId;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => switchAccountPanel(tab));
  });

  document.querySelectorAll('.account-password-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.target);
      if (!input) return;
      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      const fieldName = input.id === 'register-password-confirm' ? 'potvrdenie hesla' : 'heslo';
      button.setAttribute('aria-label', `${reveal ? 'Skryť' : 'Zobraziť'} ${fieldName}`);
      button.setAttribute('aria-pressed', String(reveal));
    });
  });

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    const field = input ? input.closest('.account-field') : null;
    if (!input || !error) return false;
    error.textContent = message;
    field.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
    if (message) input.setAttribute('aria-describedby', errorId);
    else input.removeAttribute('aria-describedby');
    return !message;
  }

  function validateEmail(inputId, errorId) {
    const input = document.getElementById(inputId);
    const value = input.value.trim();
    if (!value) return setFieldError(inputId, errorId, 'Zadaj e-mailovú adresu.');
    if (!emailPattern.test(value)) return setFieldError(inputId, errorId, 'Zadaj platný formát e-mailu.');
    return setFieldError(inputId, errorId, '');
  }

  loginPanel.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailValid = validateEmail('login-email', 'login-email-error');
    const password = document.getElementById('login-password');
    let passwordValid = true;
    if (!password.value) {
      passwordValid = setFieldError('login-password', 'login-password-error', 'Zadaj heslo.');
    } else if (password.value.length < 8) {
      passwordValid = setFieldError('login-password', 'login-password-error', 'Heslo musí mať aspoň 8 znakov.');
    } else {
      passwordValid = setFieldError('login-password', 'login-password-error', '');
    }
    const status = document.getElementById('login-status');
    status.className = 'account-status';
    if (emailValid && passwordValid) {
      status.textContent = 'Demo kontrola prebehla úspešne. Prihlásenie nie je naozaj overené.';
      status.classList.add('is-success');
    } else {
      status.textContent = 'Skontroluj zvýraznené údaje.';
      status.classList.add('is-error');
    }
  });

  registerPanel.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('register-name');
    const password = document.getElementById('register-password');
    const confirm = document.getElementById('register-password-confirm');

    let nameValid = true;
    if (!name.value.trim()) {
      nameValid = setFieldError('register-name', 'register-name-error', 'Zadaj meno.');
    } else {
      nameValid = setFieldError('register-name', 'register-name-error', '');
    }

    const emailValid = validateEmail('register-email', 'register-email-error');

    let passwordValid = true;
    if (!password.value) {
      passwordValid = setFieldError('register-password', 'register-password-error', 'Zadaj heslo.');
    } else if (password.value.length < 8) {
      passwordValid = setFieldError('register-password', 'register-password-error', 'Heslo musí mať aspoň 8 znakov.');
    } else {
      passwordValid = setFieldError('register-password', 'register-password-error', '');
    }

    let confirmValid = true;
    if (!confirm.value) {
      confirmValid = setFieldError('register-password-confirm', 'register-password-confirm-error', 'Potvrď heslo.');
    } else if (confirm.value !== password.value) {
      confirmValid = setFieldError('register-password-confirm', 'register-password-confirm-error', 'Heslá sa nezhodujú.');
    } else {
      confirmValid = setFieldError('register-password-confirm', 'register-password-confirm-error', '');
    }

    const status = document.getElementById('register-status');
    status.className = 'account-status';
    if (nameValid && emailValid && passwordValid && confirmValid) {
      status.textContent = 'Demo registrácia prebehla úspešne. Heslo sa neuložilo ani sa nevytvoril reálny účet.';
      status.classList.add('is-success');
    } else {
      status.textContent = 'Skontroluj zvýraznené údaje.';
      status.classList.add('is-error');
    }
  });
}
