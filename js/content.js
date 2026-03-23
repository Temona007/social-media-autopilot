/**
 * Content management - render cards, edit, AI caption
 */
(function() {
  function renderMedia(media) {
    if (!media || !media.length) {
      return '<div class="placeholder">📷</div>';
    }
    const m = media[0];
    if (m.type === 'placeholder' || !m.url) {
      return '<div class="placeholder">📷</div>';
    }
    if (m.type === 'video' || (m.url && m.url.match(/\.(mp4|webm|ogg)$/i))) {
      return `<video src="${m.url}" muted></video>`;
    }
    return `<img src="${m.url}" alt="Post">`;
  }

  function renderCard(post, onEdit) {
    const status = post.status || 'draft';
    const dateStr = post.scheduledAt || post.publishedAt || post.createdAt;
    const date = dateStr ? new Date(dateStr).toLocaleString(undefined, {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }) : '—';

    return `
      <article class="content-card" data-id="${post.id}">
        <div class="content-card-media">${renderMedia(post.media)}</div>
        <div class="content-card-body">
          <p class="content-card-caption">${(post.caption || 'No caption').replace(/</g, '&lt;')}</p>
          <div class="content-card-meta">
            <span class="content-card-status ${status}">${status}</span>
            <time>${date}</time>
          </div>
          <div class="content-card-actions">
            <button type="button" data-action="edit">Edit</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderScheduledItem(post) {
    const date = post.scheduledAt ? new Date(post.scheduledAt).toLocaleString(undefined, {
      weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }) : '—';

    return `
      <div class="scheduled-item" data-id="${post.id}">
        <div class="scheduled-item-thumb">${renderMedia(post.media)}</div>
        <div class="scheduled-item-info">
          <p>${(post.caption || 'No caption').replace(/</g, '&lt;').slice(0, 80)}${(post.caption || '').length > 80 ? '…' : ''}</p>
          <time datetime="${post.scheduledAt}">${date}</time>
        </div>
        <div class="scheduled-item-actions">
          <button type="button" class="btn btn-outline btn-sm" data-action="edit">Edit</button>
        </div>
      </div>
    `;
  }

  window.ContentRenderer = {
    renderCard,
    renderMedia,
    renderScheduledItem
  };
})();
