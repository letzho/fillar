// ===== Fillar — Landing Page Interactions =====

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('is-open');
  navToggle.classList.toggle('is-active');
});

// Close mobile nav after clicking a link
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('is-open'));
});

// Design upload preview
const uploadBox = document.getElementById('uploadBox');
const designUpload = document.getElementById('designUpload');
const uploadContent = document.getElementById('uploadContent');
const uploadPreview = document.getElementById('uploadPreview');

function showPreview(file) {
  if (!file) return;
  if (file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadPreview.src = e.target.result;
      uploadPreview.hidden = false;
      uploadContent.hidden = true;
    };
    reader.readAsDataURL(file);
  } else {
    uploadContent.innerHTML = `<span class="upload-box__icon">📄</span><p><strong>${file.name}</strong> selected</p>`;
  }
}

designUpload.addEventListener('change', (e) => {
  showPreview(e.target.files[0]);
});

['dragenter', 'dragover'].forEach((evt) => {
  uploadBox.addEventListener(evt, (e) => {
    e.preventDefault();
    uploadBox.classList.add('is-dragover');
  });
});

['dragleave', 'drop'].forEach((evt) => {
  uploadBox.addEventListener(evt, (e) => {
    e.preventDefault();
    uploadBox.classList.remove('is-dragover');
  });
});

uploadBox.addEventListener('drop', (e) => {
  const file = e.dataTransfer.files[0];
  if (file) {
    designUpload.files = e.dataTransfer.files;
    showPreview(file);
  }
});

// Form submit (front-end only demo — no backend wired up)
const designForm = document.getElementById('designForm');
const formSuccess = document.getElementById('formSuccess');

designForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.hidden = false;
  designForm.reset();
  uploadContent.hidden = false;
  uploadPreview.hidden = true;
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 8 ? '0 4px 20px rgba(26,26,46,0.08)' : 'none';
});
