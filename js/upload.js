/**
 * Media upload handling - client-side preview (no server for MVP)
 */
(function() {
  const uploadZone = document.getElementById('uploadZone');
  const mediaInput = document.getElementById('mediaInput');
  const uploadPreview = document.getElementById('uploadPreview');

  if (!uploadZone || !mediaInput) return;

  let selectedFiles = [];

  function renderPreview() {
    uploadPreview.innerHTML = '';
    selectedFiles.forEach((file, i) => {
      const item = document.createElement('div');
      item.className = 'upload-preview-item';

      const isVideo = file.type.startsWith('video/');
      const url = URL.createObjectURL(file);

      if (isVideo) {
        item.innerHTML = `<video src="${url}" muted></video><button type="button" class="remove-preview" data-idx="${i}">&times;</button>`;
      } else {
        item.innerHTML = `<img src="${url}" alt="Preview"><button type="button" class="remove-preview" data-idx="${i}">&times;</button>`;
      }

      item.querySelector('.remove-preview').addEventListener('click', () => {
        selectedFiles.splice(i, 1);
        URL.revokeObjectURL(url);
        renderPreview();
      });

      uploadPreview.appendChild(item);
    });
  }

  function addFiles(files) {
    const valid = Array.from(files).filter(f =>
      f.type.startsWith('image/') || f.type.startsWith('video/')
    );
    selectedFiles.push(...valid);
    renderPreview();
  }

  uploadZone.addEventListener('click', () => mediaInput.click());

  uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('dragover');
  });

  uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
  });

  uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    addFiles(e.dataTransfer.files);
  });

  mediaInput.addEventListener('change', (e) => {
    addFiles(e.target.files);
    e.target.value = '';
  });

  window.UploadManager = {
    getFiles: () => [...selectedFiles],
    clear: () => {
      selectedFiles.forEach(f => {
        if (f._previewUrl) URL.revokeObjectURL(f._previewUrl);
      });
      selectedFiles = [];
      renderPreview();
    },
    hasMedia: () => selectedFiles.length > 0
  };
})();
