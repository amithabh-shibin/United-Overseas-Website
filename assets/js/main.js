// Shared site behaviour. No frameworks or external scripts are required.
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#site-nav');

  function closeMenu() {
    if (!toggle || !navigation) return;
    navigation.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }

  if (toggle && navigation) {
    toggle.addEventListener('click', function () {
      const open = navigation.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!navigation.contains(event.target) && !toggle.contains(event.target)) {
        closeMenu();
      }
    });

    window.matchMedia('(min-width: 1025px)').addEventListener('change', closeMenu);
  }

  // Filter product groups by name or description.
  const search = document.querySelector('#product-search');
  const productCards = Array.from(document.querySelectorAll('[data-product]'));
  const count = document.querySelector('#product-count');
  const empty = document.querySelector('#no-products');

  if (search && count && empty) {
    search.addEventListener('input', function () {
      const query = search.value.trim().toLowerCase();
      let visible = 0;

      productCards.forEach(function (card) {
        const match = card.textContent.toLowerCase().includes(query);
        card.hidden = !match;
        if (match) visible += 1;
      });

      count.textContent = visible + (visible === 1 ? ' product group' : ' product groups');
      empty.hidden = visible !== 0;
    });
  }

  // Keep only one FAQ panel expanded at a time.
  const faqs = document.querySelectorAll('.faq-item');
  faqs.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqs.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  // Prepare an enquiry in WhatsApp. The visitor reviews and sends it.
  const quoteForm = document.querySelector('#quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!quoteForm.checkValidity()) {
        quoteForm.reportValidity();
        return;
      }

      const details = new FormData(quoteForm);
      const message = [
        'Hello United Overseas, I would like to request a quotation.',
        '',
        'Name: ' + details.get('name'),
        'Company: ' + (details.get('company') || 'Not provided'),
        'Phone: ' + details.get('phone'),
        'Email: ' + (details.get('email') || 'Not provided'),
        'Requirement: ' + details.get('category'),
        'Details: ' + details.get('message')
      ].join('\n');

      const destination = 'https://wa.me/971543616156?text=' + encodeURIComponent(message);
      window.open(destination, '_blank', 'noopener,noreferrer');
    });
  }

  document.querySelectorAll('[data-year]').forEach(function (year) {
    year.textContent = new Date().getFullYear();
  });
});
