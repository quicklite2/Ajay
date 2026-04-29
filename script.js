// Global State
let cart = JSON.parse(localStorage.getItem('aerotech_cart')) || [];

// Initialize Cart Count
function updateCartCount() {
  const countEl = document.querySelector('.cart-count');
  if (countEl) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.textContent = totalItems;
    // Animate badge
    gsap.fromTo(countEl, { scale: 1.5 }, { scale: 1, duration: 0.3, ease: "back.out(1.7)" });
  }
}

// Add to Cart Logic
function addToCart(productId) {
  const product = window.products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('aerotech_cart', JSON.stringify(cart));
  updateCartCount();
  showToast(`Added ${product.name} to cart`);
}

// Toast Notification
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  
  toast.innerHTML = `<i class="fas fa-check-circle" style="color: var(--accent-color);"></i> ${message}`;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Render Products Helper
function renderProducts(containerId, limit = null) {
  const container = document.getElementById(containerId);
  if (!container || !window.products) return;

  container.innerHTML = '';
  const displayProducts = limit ? window.products.slice(0, limit) : window.products;

  displayProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card glass';
    card.innerHTML = `
      <div class="product-image-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-image floating" style="animation-delay: ${Math.random() * 2}s">
      </div>
      <span class="product-category">${product.category}</span>
      <h3 class="product-title">${product.name}</h3>
      <div class="product-footer">
        <span class="product-price">$${product.price}</span>
        <button class="add-to-cart-btn" onclick="event.preventDefault(); addToCart(${product.id})">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4.25-11.5l-1.58 7.37A2 2 0 0 1 16.7 17H7.3a2 2 0 0 1-1.97-1.63L3.15 4H1V2h3.2l.8 4h15l-1.12 4.5z"/></svg>
        </button>
      </div>
    `;
    
    // Add click event for product details
    card.addEventListener('click', (e) => {
      // Don't navigate if add to cart was clicked
      if (!e.target.closest('.add-to-cart-btn')) {
        window.location.href = `product-detail.html?id=${product.id}`;
      }
    });
    
    container.appendChild(card);
  });
}

// Setup GSAP Animations
function initAnimations() {
  // Register ScrollTrigger if available
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    const heroTl = gsap.timeline();
    heroTl.from(".hero-content > *", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out"
    })
    .from(".hero-image", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    }, "-=0.6")
    .from(".hero-glow", {
      scale: 0,
      opacity: 0,
      duration: 1.5,
      ease: "power2.out"
    }, "-=1");

    // Fade in sections on scroll
    gsap.utils.toArray('.section-animate').forEach(section => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });
    });
  }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  initAnimations();

  // Sticky Header
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
});
