/**
 * HeritageVault — Shared Navbar, Shared Footer, Dark/Light Mode & RTL Controller
 * Renders identical navigation and footer across index.html and all pages/*.html
 */
(function () {
  const isSubpage = window.location.pathname.includes('/pages/');
  const rootPrefix = isSubpage ? '../' : '';
  const pagesPrefix = isSubpage ? '' : 'pages/';

  function getCurrentFile() {
    const parts = window.location.pathname.split('/');
    return parts[parts.length - 1] || 'index.html';
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.innerHTML = isDark
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg><span>Light</span>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><span>Dark</span>';
    });
  }

  function initTheme() {
    const saved = localStorage.getItem('hv_theme');
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }
  }

  function applyDirection(dir) {
    const isRtl = dir === 'rtl';
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-rtl-toggle]').forEach((btn) => {
      btn.classList.toggle('is-active', isRtl);
      btn.setAttribute('aria-pressed', String(isRtl));
      btn.textContent = isRtl ? 'LTR' : 'RTL';
    });
  }

  function initDirection() {
    const savedDir = localStorage.getItem('hv_dir');
    if (savedDir === 'rtl' || savedDir === 'ltr') {
      applyDirection(savedDir);
    } else {
      applyDirection('ltr');
    }
  }

  function renderHeader() {
    const mount = document.getElementById('site-header');
    if (!mount) return;

    const current = getCurrentFile().toLowerCase();
    const active = (file) => (current === file.toLowerCase() ? 'is-active' : '');

    mount.className = 'site-header';
    mount.innerHTML = `
      <div class="container header-inner">
        <a href="${rootPrefix}index.html" class="brand-mark" aria-label="HeritageVault Home">
          <span class="brand-grid" aria-hidden="true">
            <span>HE</span><span>RI</span>
            <span>VA</span><span>LT</span>
          </span>
          <span class="brand-wordmark">
            <span class="brand-name">HeritageVault</span>
            <span class="brand-sub">Archaeology &amp; Conservation</span>
          </span>
        </a>

        <nav class="primary-nav" id="primaryNav" aria-label="Primary Navigation">
          <div class="nav-item">
            <a href="${rootPrefix}index.html" class="nav-link ${active('index.html')}">Home</a>
          </div>
          <div class="nav-item">
            <a href="${pagesPrefix}home-2.html" class="nav-link ${active('home-2.html')}">Home 2</a>
          </div>
          <div class="nav-item">
            <a href="${pagesPrefix}about.html" class="nav-link ${active('about.html')}">About</a>
          </div>
          <div class="nav-item">
            <a href="${pagesPrefix}services.html" class="nav-link ${active('services.html')} ${active('service-details.html')}">
              Services
            
            </a>
          
          </div>
          <div class="nav-item">
            <a href="${pagesPrefix}blog.html" class="nav-link ${active('blog.html')} ${active('blog-details.html')}">
              Publications
            </a>
          
          </div>
          <div class="nav-item">
            <a href="${pagesPrefix}pricing.html" class="nav-link ${active('pricing.html')}">Pricing</a>
          </div>
          <div class="nav-item">
            <a href="${pagesPrefix}contact.html" class="nav-link ${active('contact.html')}">Contact</a>
          </div>
          <div class="mobile-drawer-controls">
            <button type="button" class="header-toggle-btn" data-theme-toggle aria-label="Toggle dark or light theme">
              Dark
            </button>
            <button type="button" class="header-toggle-btn" data-rtl-toggle aria-label="Toggle right-to-left layout">
              RTL
            </button>
          </div>
        </nav>

        <div class="header-actions">
          <button type="button" id="themeToggleBtn" class="header-toggle-btn" data-theme-toggle aria-label="Toggle dark or light theme">
            Dark
          </button>
          <button type="button" id="rtlToggleBtn" class="header-toggle-btn" data-rtl-toggle aria-label="Toggle right-to-left layout">
            RTL
          </button>
          
          <button
            type="button"
            class="mobile-menu-toggle"
            id="mobileMenuToggle"
            aria-expanded="false"
            aria-controls="primaryNav"
            aria-label="Toggle navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;

    mount.className = 'site-footer';
    mount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${rootPrefix}index.html" class="brand-mark" style="color: #FFFDF9;">
              <span class="brand-grid" style="color: #FFFDF9;" aria-hidden="true">
                <span>HE</span><span>RI</span>
                <span>VA</span><span>LT</span>
              </span>
              <span class="brand-wordmark">
                <span class="brand-name">HeritageVault</span>
                <span class="brand-sub" style="color: var(--text-on-dark-muted);">Archaeology &amp; Conservation</span>
              </span>
            </a>
            <p class="footer-brand-desc">
              Dedicated to archaeological discovery, non-invasive conservation, and open digital preservation of shared human heritage.
            </p>
          </div>

          <div class="footer-col">
            <h4>Organization</h4>
            <ul class="footer-links">
              <li><a href="${rootPrefix}index.html">Home</a></li>
              <li><a href="${pagesPrefix}home-2.html">Archive Landing</a></li>
              <li><a href="${pagesPrefix}about.html">About &amp; Mission</a></li>
              <li><a href="${pagesPrefix}contact.html">Contact &amp; Visits</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Research &amp; Services</h4>
            <ul class="footer-links">
              <li><a href="${pagesPrefix}services.html">Conservation Services</a></li>
              <li><a href="${pagesPrefix}pricing.html">Institutional Pricing</a></li>
              <li><a href="${pagesPrefix}blog.html">Research Publications</a></li>
              <li><a href="${pagesPrefix}FAQ.html">FAQs</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Governance &amp; Legal</h4>
            <ul class="footer-links">
              <li><a href="${pagesPrefix}Privacy-policy.html">Privacy Policy</a></li>
              <li><a href="${pagesPrefix}Terms-of-service.html">Terms of Service</a></li>
              <li><a href="${pagesPrefix}coming-soon.html">2027 Archive Portal</a></li>
              <li><a href="${pagesPrefix}404.html">System Status</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; 2026 HeritageVault Archaeological Research &amp; Heritage Preservation.</span>
          <span>Via della Conservazione 18, Rome · archive@heritagevault.org</span>
        </div>
      </div>
    `;
  }

  function bindHeaderEvents() {
    document.querySelectorAll('[data-theme-toggle]').forEach((themeBtn) => {
      themeBtn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem('hv_theme', next);
        applyTheme(next);
      });
    });

    document.querySelectorAll('[data-rtl-toggle]').forEach((rtlBtn) => {
      rtlBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
        localStorage.setItem('hv_dir', next);
        applyDirection(next);
      });
    });

    const menuToggle = document.getElementById('mobileMenuToggle');
    const primaryNav = document.getElementById('primaryNav');
    if (menuToggle && primaryNav) {
      menuToggle.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.lang-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });
  }

  // Initialize immediately on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initTheme();
    initDirection();
    bindHeaderEvents();
  });
})();
