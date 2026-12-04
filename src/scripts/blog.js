/**
 * HeritageVault — Blog / Research Publications Search, Filter & Dynamic Article Loader
 */
document.addEventListener('DOMContentLoaded', () => {
  const articles = Array.isArray(window.HV_ARTICLES) ? window.HV_ARTICLES : [];

  // 1. Blog Listing Page (blog.html)
  const blogGrid = document.getElementById('blogGrid');
  if (blogGrid) {
    const searchInput = document.getElementById('blogSearchInput');
    const filterButtons = document.querySelectorAll('.blog-filter-btn');
    const emptyState = document.getElementById('blogEmptyState');
    let activeCategory = 'all';

    function renderList() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = articles.filter((art) => {
        const catMatch = activeCategory === 'all' || art.category === activeCategory;
        const textMatch =
          !query ||
          art.title.toLowerCase().includes(query) ||
          art.excerpt.toLowerCase().includes(query) ||
          art.author.toLowerCase().includes(query);
        return catMatch && textMatch;
      });

      if (emptyState) {
        emptyState.style.display = filtered.length === 0 ? 'block' : 'none';
      }

      blogGrid.innerHTML = filtered
        .map(
          (art) => `
          <article class="site-card">
            <div class="site-media">
              <img src="${art.image}" alt="${art.title}" />
              <span class="site-badge">${art.category}</span>
            </div>
            <div class="site-body">
              <div class="site-meta">${art.date} · ${art.readTime}</div>
              <h3 class="site-title">${art.title}</h3>
              <p class="site-desc">${art.excerpt}</p>
              <a href="blog-details.html?id=${encodeURIComponent(art.id)}" class="site-link">
                Read Full Study &rarr;
              </a>
            </div>
          </article>`
        )
        .join('');
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeCategory = btn.dataset.category || 'all';
        renderList();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', renderList);
    }

    renderList();
  }

  // 2. Dynamic Blog Details Page (blog-details.html)
  const detailsRoot = document.getElementById('blogDetailsRoot');
  if (detailsRoot && articles.length > 0) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const article = articles.find((a) => a.id === id) || articles[0];
    const recent = articles.filter((a) => a.id !== article.id).slice(0, 4);

    document.title = `${article.title} — HeritageVault Journal`;

    detailsRoot.innerHTML = `
      <section class="subpage-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="../index.html">Home</a>
            <span>/</span>
            <a href="blog.html">Publications</a>
            <span>/</span>
            <span>${article.category}</span>
          </nav>
          <span class="eyebrow">${article.date} · ${article.readTime}</span>
          <h1 class="subpage-hero-title">${article.title}</h1>
          <p class="subpage-hero-lead">By ${article.author}</p>
        </div>
      </section>

      <section class="section">
        <div class="container" style="display: grid; grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr); gap: 3rem; align-items: start;">
          <article>
            <figure class="excavation-feature-img" style="margin-bottom: 2rem;">
              <img src="${article.image}" alt="${article.title}" />
            </figure>
            <p class="mission-statement" style="font-size: 1.45rem; margin-bottom: 1.5rem;">
              ${article.excerpt}
            </p>
            <div style="display: grid; gap: 1.25rem; color: var(--text-secondary); font-size: 1.02rem; line-height: 1.78;">
              ${article.content.map((p) => `<p>${p}</p>`).join('')}
            </div>
            <div style="margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
              <a href="blog.html" class="btn btn-outline">&larr; Back to All Publications</a>
              <a href="contact.html" class="btn btn-primary">Request Archival Citation</a>
            </div>
          </article>

          <aside style="display: grid; gap: 1.5rem;">
            <div class="stat-card">
              <span class="eyebrow">Related Studies</span>
              <h3 class="site-title" style="margin-bottom: 1rem;">Recent Dispatches</h3>
              <div style="display: grid; gap: 1rem;">
                ${recent
                  .map(
                    (r) => `
                  <a href="blog-details.html?id=${encodeURIComponent(r.id)}" style="display: block; padding-bottom: 0.85rem; border-bottom: 1px solid var(--border-hairline);">
                    <div class="site-meta">${r.category} · ${r.date}</div>
                    <div style="font-weight: 700; font-size: 0.94rem; line-height: 1.35;">${r.title}</div>
                  </a>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="stat-card">
              <span class="eyebrow">Journal Alerts</span>
              <h3 class="site-title" style="margin-bottom: 0.5rem;">Subscribe to Monographs</h3>
              <p class="site-desc" style="margin-bottom: 1rem;">Receive seasonal excavation reports and conservation papers.</p>
              <form data-validate="true" data-success-msg="Thank you. Your institutional email has been subscribed to HeritageVault Monograph Alerts.">
                <div style="margin-bottom: 0.75rem;">
                  <input type="email" name="email" class="hv-input" placeholder="scholar@university.edu" required />
                  <div class="field-error">Please enter a valid email address.</div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Subscribe</button>
                <div class="form-success-banner" role="status"></div>
              </form>
            </div>
          </aside>
        </div>
      </section>
    `;
  }
});
