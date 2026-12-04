/**
 * HeritageVault — Dynamic Service Details Renderer
 * Reads ?id=<service-id> from the URL and renders matching service data.
 */
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('serviceDetailsRoot');
  if (!container || !Array.isArray(window.HV_SERVICES)) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const service =
    window.HV_SERVICES.find((s) => s.id === requestedId) || window.HV_SERVICES[0];

  document.title = `${service.title} — HeritageVault`;

  const related = window.HV_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  container.innerHTML = `
    <section class="subpage-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html">Home</a>
          <span>/</span>
          <a href="services.html">Services</a>
          <span>/</span>
          <span>${service.code}</span>
        </nav>
        <span class="eyebrow">${service.category} · ${service.leadTime}</span>
        <h1 class="subpage-hero-title">${service.title}</h1>
        <p class="subpage-hero-lead">${service.subtitle}</p>
      </div>
    </section>

    <section class="section">
      <div class="container conservation-split">
        <figure class="conservation-image">
          <img src="${service.image}" alt="${service.title}" />
        </figure>
        <div>
          <span class="eyebrow">Methodology &amp; Scope</span>
          <h2 class="section-title" style="margin-bottom: 1rem;">Protocol Overview</h2>
          <p class="mission-body">${service.overview}</p>
          <div class="pillar-list">
            ${service.features
              .map(
                (feat, idx) => `
              <div class="pillar-item">
                <span class="pillar-num">0${idx + 1}</span>
                <div><p>${feat}</p></div>
              </div>`
              )
              .join('')}
          </div>
          <a href="contact.html?service=${encodeURIComponent(service.id)}" class="btn btn-primary">
            Request Field Assessment
          </a>
        </div>
      </div>
    </section>

    <section class="section section-sand">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Engagement Tiers</span>
            <h2 class="section-title">Institutional Pricing</h2>
          </div>
          <a href="pricing.html" class="btn btn-outline">Compare All Plans</a>
        </div>
        <div class="sites-grid">
          ${service.tiers
            .map(
              (tier, i) => `
            <article class="stat-card" style="${i === 1 ? 'border-color: var(--accent-terracotta); border-width: 2px;' : ''}">
              <span class="eyebrow">${tier.period}</span>
              <h3 class="site-title">${tier.name}</h3>
              <div class="stat-value" style="margin-block: 0.75rem;">${tier.price}</div>
              <p class="site-desc">${tier.highlights}</p>
              <a href="contact.html?service=${encodeURIComponent(service.id)}" class="btn ${i === 1 ? 'btn-primary' : 'btn-outline'}">
                Select Tier
              </a>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 900px;">
        <div class="section-header">
          <div>
            <span class="eyebrow">Technical Clarification</span>
            <h2 class="section-title">Service FAQs</h2>
          </div>
        </div>
        <div id="serviceFaqList">
          ${service.faqs
            .map(
              (item, idx) => `
            <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
              <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
                <span>${item.q}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div class="faq-panel">${item.a}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-sand">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">Related Capabilities</span>
            <h2 class="section-title">Explore Other Services</h2>
          </div>
          <a href="services.html" class="btn btn-outline">All Services</a>
        </div>
        <div class="sites-grid">
          ${related
            .map(
              (rel) => `
            <article class="site-card">
              <div class="site-media">
                <img src="${rel.image}" alt="${rel.title}" />
                <span class="site-badge">${rel.category}</span>
              </div>
              <div class="site-body">
                <div class="site-meta">${rel.code} · ${rel.leadTime}</div>
                <h3 class="site-title">${rel.title}</h3>
                <p class="site-desc">${rel.subtitle}</p>
                <a href="service-details.html?id=${encodeURIComponent(rel.id)}" class="site-link">
                  View Service Details &rarr;
                </a>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;

  // Bind dynamic FAQ accordion
  container.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
});
