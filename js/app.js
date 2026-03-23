/**
 * Main app logic - dashboard, modals, navigation
 */
(function() {
  // Auth guard for app.html
  if (typeof sessionStorage !== 'undefined') {
    if (sessionStorage.getItem('sma_demo_auth') !== 'true') {
      window.location.href = 'index.html';
      return;
    }
  }

  const pageTitle = document.getElementById('pageTitle');
  const contentGrid = document.getElementById('contentGrid');
  const contentList = document.getElementById('contentList');
  const scheduledPosts = document.getElementById('scheduledPosts');
  const statPosts = document.getElementById('statPosts');
  const statScheduled = document.getElementById('statScheduled');
  const statPublished = document.getElementById('statPublished');

  const uploadModal = document.getElementById('uploadModal');
  const editModal = document.getElementById('editModal');
  const uploadTrigger = document.getElementById('uploadTrigger');
  const logoutBtn = document.getElementById('logoutBtn');

  const generateCaptionBtn = document.getElementById('generateCaption');
  const regenerateCaptionBtn = document.getElementById('regenerateCaption');
  const postCaption = document.getElementById('postCaption');
  const postSchedule = document.getElementById('postSchedule');
  const savePostBtn = document.getElementById('savePost');
  const updatePostBtn = document.getElementById('updatePost');

  let editingPostId = null;

  function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function refreshUI() {
    const posts = DataStore.getAll();
    const stats = DataStore.getStats();

    if (statPosts) statPosts.textContent = stats.total;
    if (statScheduled) statScheduled.textContent = stats.scheduled;
    if (statPublished) statPublished.textContent = stats.published;

    if (contentGrid) {
      contentGrid.innerHTML = posts.slice(0, 6).map(p =>
        ContentRenderer.renderCard(p)
      ).join('');
    }

    if (contentList) {
      contentList.innerHTML = posts.map(p =>
        ContentRenderer.renderCard(p)
      ).join('');
    }

    if (scheduledPosts) {
      const scheduled = DataStore.getScheduled();
      scheduledPosts.innerHTML = scheduled.length
        ? scheduled.map(p => ContentRenderer.renderScheduledItem(p)).join('')
        : '<p class="empty-state">No scheduled posts</p>';
    }

    // Rebind card actions
    document.querySelectorAll('.content-card [data-action="edit"]').forEach(btn => {
      btn.onclick = () => {
        const card = btn.closest('.content-card');
        if (card) openEditModal(card.dataset.id);
      };
    });

    document.querySelectorAll('.scheduled-item [data-action="edit"]').forEach(btn => {
      btn.onclick = () => {
        const el = btn.closest('.scheduled-item');
        if (el) openEditModal(el.dataset.id);
      };
    });
  }

  function openUploadModal() {
    editingPostId = null;
    if (postCaption) postCaption.value = '';
    if (postSchedule) postSchedule.value = '';
    if (window.UploadManager) UploadManager.clear();
    document.querySelectorAll('#uploadModal input[name="platform"]').forEach(cb => {
      cb.checked = cb.value === 'instagram';
    });
    openModal(uploadModal);
  }

  function openEditModal(id) {
    const post = DataStore.getById(id);
    if (!post) return;
    editingPostId = id;

    document.getElementById('editCaption').value = post.caption || '';
    const scheduleInput = document.getElementById('editSchedule');
    if (scheduleInput && post.scheduledAt) {
      scheduleInput.value = post.scheduledAt.slice(0, 16);
    } else if (scheduleInput) {
      scheduleInput.value = '';
    }

    const preview = document.getElementById('editPreview');
    preview.innerHTML = ContentRenderer.renderMedia(post.media);

    openModal(editModal);
  }

  function saveNewPost() {
    const files = window.UploadManager ? UploadManager.getFiles() : [];
    const caption = postCaption ? postCaption.value.trim() : '';
    const scheduleVal = postSchedule ? postSchedule.value : '';
    const platforms = Array.from(document.querySelectorAll('#uploadModal input[name="platform"]:checked'))
      .map(cb => cb.value);

    const media = files.length
      ? files.map(f => ({
          type: f.type.startsWith('video/') ? 'video' : 'image',
          url: URL.createObjectURL(f)
        }))
      : [{ type: 'placeholder', url: null }];

    const post = {
      media,
      caption,
      status: scheduleVal ? 'scheduled' : 'draft',
      scheduledAt: scheduleVal || null,
      publishedAt: null,
      platforms: platforms.length ? platforms : ['instagram']
    };

    DataStore.add(post);
    if (window.UploadManager) UploadManager.clear();
    closeModal(uploadModal);
    refreshUI();
  }

  function updateExistingPost() {
    if (!editingPostId) return;
    const caption = document.getElementById('editCaption').value.trim();
    const scheduleVal = document.getElementById('editSchedule').value;

    DataStore.update(editingPostId, {
      caption,
      scheduledAt: scheduleVal || null,
      status: scheduleVal ? 'scheduled' : 'draft'
    });

    closeModal(editModal);
    editingPostId = null;
    refreshUI();
  }

  function runAIGenerate(targetTextarea, button) {
    if (!button) return;
    const originalText = button.textContent;
    button.disabled = true;
    button.classList.add('ai-loading');
    button.textContent = '';

    mockGenerateCaption().then(caption => {
      targetTextarea.value = caption;
      button.disabled = false;
      button.classList.remove('ai-loading');
      button.textContent = originalText;
    });
  }

  // Event bindings
  uploadTrigger?.addEventListener('click', openUploadModal);

  logoutBtn?.addEventListener('click', () => {
    sessionStorage.removeItem('sma_demo_auth');
    sessionStorage.removeItem('sma_demo_user');
    window.location.href = 'index.html';
  });

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const view = item.dataset.view;
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById('view' + view.charAt(0).toUpperCase() + view.slice(1));
      if (panel) panel.classList.add('active');

      const titles = { dashboard: 'Dashboard', content: 'Content', schedule: 'Schedule' };
      if (pageTitle) pageTitle.textContent = titles[view] || 'Dashboard';
    });
  });

  document.querySelectorAll('.modal .modal-close, .modal [data-action="cancel"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) closeModal(modal);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', () => closeModal(backdrop.closest('.modal')));
  });

  generateCaptionBtn?.addEventListener('click', () =>
    runAIGenerate(postCaption, generateCaptionBtn)
  );

  regenerateCaptionBtn?.addEventListener('click', () =>
    runAIGenerate(document.getElementById('editCaption'), regenerateCaptionBtn)
  );

  savePostBtn?.addEventListener('click', saveNewPost);
  updatePostBtn?.addEventListener('click', updateExistingPost);

  refreshUI();
})();
