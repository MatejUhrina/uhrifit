const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const yearTarget = document.getElementById('year');

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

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
    if (!input || !input.value.trim()) {
      event.preventDefault();
      input.focus();
    }
  });
}
