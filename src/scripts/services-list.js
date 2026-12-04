/**
 * HeritageVault — Services Directory Renderer (services.html)
 */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('servicesDirectoryGrid');
  if (!grid || !Array.isArray(window.HV_SERVICES)) return;

  grid.innerHTML = window.HV_SERVICES.map(
    (srv) => `
    <article class="site-card">
      <div class="site-media">
        <img src="${srv.image}" alt="${srv.title}" />
        <span class="site-badge">${srv.category}</span>
      </div>
      <div class="site-body">
        <div class="site-meta">${srv.code} · ${srv.leadTime}</div>
        <h3 class="site-title">${srv.title}</h3>
        <p class="site-desc">${srv.subtitle}</p>
        <a href="service-details.html?id=${encodeURIComponent(srv.id)}" class="site-link">
          Inspect Protocol &amp; Pricing &rarr;
        </a>
      </div>
    </article>`
  ).join('');
});
