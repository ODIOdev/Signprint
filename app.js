import heroQuoteDefaultImg from './assets/hero-quote-default.png?url';
import heroSignsLiquorImg from './assets/hero-signs.jpg?url';
import heroSignsNeonIcecreamImg from './assets/hero-signs-neon-icecream.jpg?url';
import heroSignsFatTacoImg from './assets/hero-signs-fat-taco.jpg?url';
import heroSignsGarageImg from './assets/hero-signs-garage.jpg?url';
import heroVinylImg from './assets/hero-vinyl.jpg?url';
import heroPrintingImg from './assets/hero-printing.jpg?url';
import heroVehicleWrapImg from './assets/hero-vehicle-wrap.jpg?url';
import {
  initSquareSignsUI,
  initMobileMenu,
  initStickyHeader,
  initFileUpload,
  initHeroCarousel,
  showToast,
} from './design-system/functions.js';
import { initCart } from './cart-ui.js';
import { initSearch } from './search-ui.js';

initSquareSignsUI();
initCart({ openOnAdd: false });
initSearch();

const header = document.getElementById('site-header');
if (header) initStickyHeader(header);

const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileOverlay = document.getElementById('mobile-overlay');
if (menuToggle && mobileDrawer) {
  initMobileMenu(menuToggle, mobileDrawer, mobileOverlay);
}

const productSelect = document.getElementById('product');
const subProductField = document.getElementById('sub-product-field');
const subProductSelect = document.getElementById('sub-product');
const heroImage = document.getElementById('hero-image');
const heroMediaCard = document.getElementById('hero-media-card');
const heroUnit = document.querySelector('.hero__unit');

const uploadZone = document.getElementById('upload-zone');
const designFile = document.getElementById('design-file');
const uploadFileList = document.getElementById('upload-file-list');
const previewModal = document.getElementById('upload-preview-modal');
const previewTitle = document.getElementById('upload-preview-title');
const previewBody = document.getElementById('upload-preview-body');

const uploadedFiles = [];
let fileIdCounter = 0;

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isSignsProduct() {
  return productSelect?.value === 'signs';
}

function renderUploadFileList() {
  if (!uploadFileList) return;

  uploadFileList.innerHTML = '';

  uploadedFiles.forEach((entry) => {
    const row = document.createElement('li');
    row.className = 'upload-file-list__row';
    row.dataset.fileId = entry.id;

    const name = document.createElement('span');
    name.className = 'upload-file-list__name';
    name.textContent = entry.file.name;
    name.title = entry.file.name;

    const meta = document.createElement('span');
    meta.className = 'upload-file-list__meta';
    meta.textContent = formatFileSize(entry.file.size);

    const actions = document.createElement('div');
    actions.className = 'upload-file-list__actions';

    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'upload-file-list__btn';
    previewBtn.textContent = 'Preview';
    previewBtn.addEventListener('click', () => openFilePreview(entry));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'upload-file-list__btn upload-file-list__btn--delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => removeUploadedFile(entry.id));

    actions.append(previewBtn, deleteBtn);
    row.append(name, meta, actions);
    uploadFileList.appendChild(row);
  });

  const showList = isSignsProduct() && uploadedFiles.length > 0;
  uploadFileList.hidden = !showList;
}

function addUploadedFile(file) {
  const entry = {
    id: String(++fileIdCounter),
    file,
    url: URL.createObjectURL(file),
  };
  uploadedFiles.push(entry);
  renderUploadFileList();
}

function removeUploadedFile(id) {
  const index = uploadedFiles.findIndex((entry) => entry.id === id);
  if (index === -1) return;
  URL.revokeObjectURL(uploadedFiles[index].url);
  uploadedFiles.splice(index, 1);
  renderUploadFileList();
  showToast('File removed', 'success');
}

function openFilePreview(entry) {
  if (!previewModal || !previewBody || !previewTitle) return;

  previewTitle.textContent = entry.file.name;
  previewBody.innerHTML = '';

  if (entry.file.type.startsWith('image/')) {
    const img = document.createElement('img');
    img.src = entry.url;
    img.alt = entry.file.name;
    previewBody.appendChild(img);
  } else if (entry.file.type === 'application/pdf') {
    const iframe = document.createElement('iframe');
    iframe.src = entry.url;
    iframe.title = entry.file.name;
    previewBody.appendChild(iframe);
  }

  previewModal.hidden = false;
  previewModal.setAttribute('aria-hidden', 'false');
}

function closeFilePreview() {
  if (!previewModal || !previewBody) return;
  previewModal.hidden = true;
  previewModal.setAttribute('aria-hidden', 'true');
  previewBody.innerHTML = '';
}

previewModal?.querySelectorAll('[data-close-preview]').forEach((el) => {
  el.addEventListener('click', closeFilePreview);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && previewModal && !previewModal.hidden) {
    closeFilePreview();
  }
});

if (uploadZone && designFile) {
  initFileUpload(uploadZone, designFile, (file) => {
    if (isSignsProduct()) {
      addUploadedFile(file);
      showToast('File uploaded successfully', 'success');
    } else {
      uploadZone.classList.add('has-file');
      uploadZone.querySelector('.upload-zone__text').textContent = file.name;
      showToast('Design uploaded successfully', 'success');
    }
  }, { multiple: true });
}

document.getElementById('product-search')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Quote request received — we\'ll be in touch!', 'success');
});

const heroCarousel = document.getElementById('hero-carousel');
const heroCarouselSlides = document.getElementById('hero-carousel-slides');
const heroCarouselDots = document.getElementById('hero-carousel-dots');

const DEFAULT_HERO_IMAGE = heroQuoteDefaultImg;

const signsCarouselImages = [
  { src: heroSignsLiquorImg, alt: 'Liquor store neon sign', position: 'center top' },
  { src: heroSignsNeonIcecreamImg, alt: 'Neon ice cream shop sign', position: 'center center' },
  { src: heroSignsFatTacoImg, alt: 'FAT TACO marquee sign', position: 'center center' },
  { src: heroSignsGarageImg, alt: 'Garage neon sign', position: 'center center' },
];

let heroCarouselController = null;

const heroImages = {
  vinyl: {
    src: heroVinylImg,
  },
  printing: {
    src: heroPrintingImg,
  },
  'vehicle-wrap': {
    src: heroVehicleWrapImg,
  },
};

function clearHeroMediaBackground() {
  heroMediaCard?.classList.remove('hero__media-card--contain');
  if (heroMediaCard) heroMediaCard.style.backgroundImage = '';
}

function showDefaultHeroPhoto() {
  clearHeroMediaBackground();
  if (!heroMediaCard) return;
  heroMediaCard.style.backgroundImage = `url("${DEFAULT_HERO_IMAGE}")`;
  heroMediaCard.classList.add('hero__media-card--contain');
  if (heroImage) heroImage.hidden = true;
}

function showProductHeroPhoto(src) {
  clearHeroMediaBackground();
  if (!heroImage) return;
  heroImage.hidden = false;
  heroImage.src = src;
  heroImage.style.objectPosition = '';
}

function teardownSignsCarousel() {
  heroCarouselController?.destroy();
  heroCarouselController = null;
  if (heroCarousel) heroCarousel.hidden = true;
}

function setupSignsCarousel() {
  if (!heroCarousel || !heroCarouselSlides || !heroCarouselDots || !heroImage) return;

  clearHeroMediaBackground();
  heroCarouselController?.destroy();
  heroCarouselSlides.innerHTML = '';
  heroCarouselDots.innerHTML = '';

  signsCarouselImages.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.className = `hero-carousel__slide${index === 0 ? ' is-active' : ''}`;
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${signsCarouselImages.length}`);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.className = 'hero-carousel__image';
    img.style.objectPosition = item.position;
    slide.appendChild(img);
    heroCarouselSlides.appendChild(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `hero-carousel__dot${index === 0 ? ' is-active' : ''}`;
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    heroCarouselDots.appendChild(dot);
  });

  heroImage.hidden = true;
  heroCarousel.hidden = false;
  heroCarouselController = initHeroCarousel(heroCarousel, { intervalMs: 5000 });
}

function updateHeroImage() {
  if (!heroImage || !productSelect) return;
  const product = productSelect.value;

  if (product === 'signs') {
    heroUnit?.classList.add('hero__unit--split');
    setupSignsCarousel();
    return;
  }

  teardownSignsCarousel();
  const config = heroImages[product];

  heroUnit?.classList.add('hero__unit--split');

  if (config) {
    showProductHeroPhoto(config.src);
  } else {
    showDefaultHeroPhoto();
  }
}

const subProductOptions = {
  signs: [
    'Awnings',
    'Window Wrap',
    'Aluminum Signs',
    'Custom',
  ],
  vinyl: [
    'Vinyl Banners',
    'Vinyl Lettering',
    'Window Decals',
    'Wall Decals',
    'Floor Decals',
    'Vehicle Lettering',
  ],
  printing: [
    'Business Cards',
    'Flyers',
    'Brochures',
    'Posters',
    'Postcards',
    'Letterhead',
  ],
  'vehicle-wrap': [
    'Full Vehicle Wrap',
    'Partial Wrap',
    'Fleet Graphics',
    'Truck Wrap',
    'Van Wrap',
    'Custom Decals',
  ],
};

function updateSubProductOptions() {
  const product = productSelect?.value;
  if (!subProductSelect || !subProductField) return;

  subProductSelect.innerHTML = '<option value="" disabled selected>Select a type</option>';

  if (product && subProductOptions[product]) {
    subProductField.classList.remove('is-hidden');
    subProductOptions[product].forEach((label) => {
      const option = document.createElement('option');
      option.value = label.toLowerCase().replace(/\s+/g, '-');
      option.textContent = label;
      subProductSelect.appendChild(option);
    });
    subProductSelect.required = true;
  } else {
    subProductField.classList.add('is-hidden');
    subProductSelect.required = false;
  }
}

function updateProductFields() {
  updateSubProductOptions();
  updateHeroImage();
  heroUnit?.classList.toggle('hero__unit--signs', productSelect?.value === 'signs');
  renderUploadFileList();

  if (uploadZone && !isSignsProduct()) {
    uploadZone.classList.remove('has-file');
    uploadZone.querySelector('.upload-zone__text').textContent = 'Drag & drop or click to upload';
  }
}

productSelect?.addEventListener('change', updateProductFields);
updateProductFields();

const phoneInput = document.getElementById('phone');
phoneInput?.addEventListener('input', () => {
  const digits = phoneInput.value.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) {
    phoneInput.value = '';
    return;
  }
  if (digits.length <= 3) {
    phoneInput.value = `(${digits}`;
  } else if (digits.length <= 6) {
    phoneInput.value = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  } else {
    phoneInput.value = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
});

function initServicesNav() {
  const navLinks = document.querySelectorAll('.services-nav__link');
  const sections = [...navLinks]
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!navLinks.length || !sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) setActive(visible[0].target.id);
    },
    { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
  );

  sections.forEach((section) => observer.observe(section));
  setActive(sections[0].id);
}

initServicesNav();
