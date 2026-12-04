/**
 * HeritageVault — Homepage & Shared Interactive Utilities
 */
document.addEventListener('DOMContentLoaded', () => {
  // Digital Archives Category Filtering (Home Page)
  const filterButtons = document.querySelectorAll('.filter-pill');
  const archiveCards = document.querySelectorAll('#archiveGrid .archive-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      archiveCards.forEach((card) => {
        const category = card.dataset.category;
        const matches = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Static FAQ Accordions (FAQ.html & other pages)
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
});
