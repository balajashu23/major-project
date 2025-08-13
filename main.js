// Main JS: slider, navbar toggle, gallery modal, cart functionality, basic form prevention
document.addEventListener('DOMContentLoaded', function () {

  // NAVBAR TOGGLE
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle && navToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });

  // SLIDER
  const slides = document.querySelectorAll('.slide');
  let current = 0;
  const showSlide = (i) => {
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
  };
  document.getElementById('nextSlide').addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });
  document.getElementById('prevSlide').addEventListener('click', () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });
  // autoplay
  setInterval(() => { current = (current + 1) % slides.length; showSlide(current); }, 5000);

  // IMAGE MODAL / GALLERY LIGHTBOX
  const galleryItems = document.querySelectorAll('.gallery-item, .view-btn');
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  // Build an array of gallery sources for prev/next
  const gallerySources = Array.from(document.querySelectorAll('.gallery-item')).map(img => ({
    src: img.src,
    caption: img.dataset.caption || img.alt || ''
  }));

  let modalIndex = 0;
  function openModalBySrc(src, caption) {
    // find index
    modalIndex = gallerySources.findIndex(g => g.src === src);
    if (modalIndex === -1) {
      // fallback if not in gallery (e.g. view-btn)
      modalIndex = 0;
      modalImg.src = src;
      modalCaption.textContent = caption || '';
    } else {
      modalImg.src = gallerySources[modalIndex].src;
      modalCaption.textContent = gallerySources[modalIndex].caption || caption || '';
    }
    modal.style.display = 'flex';
  }
  galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const src = item.tagName === 'IMG' ? item.src : item.dataset.src;
      const caption = item.dataset.caption || item.dataset.name || item.alt;
      openModalBySrc(src, caption);
    });
  });
  modalClose.addEventListener('click', () => modal.style.display = 'none');
  modalPrev.addEventListener('click', () => {
    modalIndex = (modalIndex - 1 + gallerySources.length) % gallerySources.length;
    modalImg.src = gallerySources[modalIndex].src;
    modalCaption.textContent = gallerySources[modalIndex].caption;
  });
  modalNext.addEventListener('click', () => {
    modalIndex = (modalIndex + 1) % gallerySources.length;
    modalImg.src = gallerySources[modalIndex].src;
    modalCaption.textContent = gallerySources[modalIndex].caption;
  });
  window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

  // CART / E-COMMERCE (simple client-side)
  const cartBtn = document.getElementById('cartBtn');
  const cartModal = document.getElementById('cartModal');
  const cartClose = document.getElementById('cartClose');
  const cartCount = document.getElementById('cartCount');
  const cartItemsEl = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  let cart = [];

  function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsEl.innerHTML = '';
    let total = 0;
    cart.forEach((it, idx) => {
      total += Number(it.price);
      const div = document.createElement('div');
      div.className = 'cart-row';
      div.innerHTML = `<strong>${it.name}</strong> — $${it.price} <button data-idx="${idx}" class="btn remove">Remove</button>`;
      cartItemsEl.appendChild(div);
    });
    cartTotalEl.textContent = total.toFixed(2);
    // attach remove handlers
    document.querySelectorAll('.remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = e.target.dataset.idx;
        cart.splice(idx,1);
        updateCartUI();
      });
    });
  }

  // Add to cart handlers for shop and adopt
  document.querySelectorAll('.add-to-cart, .adopt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = btn.dataset.price;
      cart.push({id,name,price});
      updateCartUI();
    });
  });

 cartBtn.addEventListener('click', () => {
  if (cartModal.style.display === 'flex') {
    cartModal.style.display = 'none'; // Close if already open
  } else {
    cartModal.style.display = 'flex'; // Open if closed
  }
});

  cartClose.addEventListener('click', () => { cartModal.style.display = 'none'; });
  checkoutBtn.addEventListener('click', () => {
    if (!cart.length) { alert('Cart is empty'); return; }
    // In a production project you'd integrate a payment gateway or redirect to a server endpoint.
    alert('Thank you! Checkout simulated. Total: $' + cart.reduce((s,i)=>s+Number(i.price),0).toFixed(2));
    cart = [];
    updateCartUI();
    cartModal.style.display = 'none';
  });

  // Simple contact form: prevent default to avoid missing Formspree setup
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function (e) {
    // If you want to use Formspree or backend, remove the preventDefault
    // e.preventDefault();
    // alert('Form submitted (demo)!');
    // For instructors: explain that actual form handling is done via Formspree or a backend.
  });

  // Set copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Accessibility: allow ESC to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modal.style.display = 'none';
      cartModal.style.display = 'none';
    }
  });
});