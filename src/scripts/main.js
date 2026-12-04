/**
 * HeritageVault — Homepage Interactive Controls
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer Toggle
  const menuToggle = document.getElementById('mobileMenuToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when an anchor link is clicked
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (primaryNav.classList.contains('is-open')) {
          primaryNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // 2. Digital Archives Category Filtering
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

  // 3. Header Language Switcher State
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      langButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.documentElement.lang = btn.dataset.lang || 'en';
    });
  });
});
