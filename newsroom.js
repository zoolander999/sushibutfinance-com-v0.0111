(function () {
    const grid = document.getElementById('news-grid');
    if (!grid) return;

    fetch('news.json')
        .then((res) => {
            if (!res.ok) throw new Error('Failed to load news');
            return res.json();
        })
        .then((items) => {
            grid.innerHTML = items.map((item) => `
                <article class="news-card">
                    <div class="news-card-body">
                        <p class="news-date">${escapeHtml(item.date)}</p>
                        <h3>${escapeHtml(item.title)}</h3>
                        <p>${escapeHtml(item.summary)}</p>
                        <a href="${escapeAttr(item.url)}" class="read-more">${escapeHtml(item.cta || 'Read more')} <span aria-hidden="true">→</span></a>
                    </div>
                </article>
            `).join('');
        })
        .catch(() => {
            grid.innerHTML = '<p class="news-fallback">Unable to load announcements. <a href="index.html">Return home</a>.</p>';
        });

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function escapeAttr(str) {
        return escapeHtml(str).replace(/'/g, '&#39;');
    }
})();
