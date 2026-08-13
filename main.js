// --- Loader ---
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 500); // delay for visual effect
  }
});

// --- Scroll Observer for Fade Ins ---
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal-up').forEach(el => {
  observer.observe(el);
});

// --- Header Scroll State ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// --- Horizontal Scroll Logic ---
const journeyContainer = document.getElementById('journeyContainer');
const journeyScroll = document.getElementById('journeyScroll');

if (window.innerWidth >= 992) {
  window.addEventListener('scroll', () => {
    if (!journeyContainer) return;
    
    const rect = journeyContainer.getBoundingClientRect();
    const containerTop = rect.top;
    const containerHeight = rect.height - window.innerHeight; // The scrollable distance
    
    if (containerTop <= 0 && containerTop >= -containerHeight) {
      // Element is pinned
      const progress = Math.abs(containerTop) / containerHeight;
      // Calculate how far to move horizontally
      const maxScroll = journeyScroll.scrollWidth - window.innerWidth;
      const translateX = progress * maxScroll;
      
      journeyScroll.style.transform = `translate3d(-${translateX}px, 0, 0)`;
    } else if (containerTop > 0) {
      journeyScroll.style.transform = `translate3d(0, 0, 0)`;
    } else {
      journeyScroll.style.transform = `translate3d(-${journeyScroll.scrollWidth - window.innerWidth}px, 0, 0)`;
    }
  });
}

// --- Cart Logic ---
const cartToggle = document.getElementById('cartToggle');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const addToCartBtn = document.getElementById('addToCartBtn');
const emptyCartMsg = document.getElementById('emptyCartMsg');
const cartItemPlaceholder = document.getElementById('cartItemPlaceholder');
const cartTotal = document.getElementById('cartTotal');
const cartQtyDisplay = document.getElementById('cartQty');
const navCartCount = document.getElementById('navCartCount');

let cartItems = 0;
const price = 1999;

function toggleCart() {
  cartDrawer.classList.toggle('open');
  cartOverlay.classList.toggle('open');
}

cartToggle.addEventListener('click', (e) => {
  e.preventDefault();
  toggleCart();
});

closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

function updateCartUI() {
  navCartCount.textContent = cartItems;
  cartToggle.textContent = `CART (${cartItems})`;
  
  if (cartItems > 0) {
    emptyCartMsg.style.display = 'none';
    cartItemPlaceholder.style.display = 'flex';
    cartQtyDisplay.textContent = cartItems;
    cartTotal.textContent = `₹${(cartItems * price).toLocaleString('en-IN')}`;
  } else {
    emptyCartMsg.style.display = 'block';
    cartItemPlaceholder.style.display = 'none';
    cartTotal.textContent = `₹0`;
  }
}

addToCartBtn.addEventListener('click', () => {
  cartItems++;
  updateCartUI();
  
  // Optional: automatically open cart when adding
  if (!cartDrawer.classList.contains('open')) {
    toggleCart();
  }
});

// Cart item quantity buttons
document.getElementById('qtyPlus').addEventListener('click', () => {
  cartItems++;
  updateCartUI();
});

document.getElementById('qtyMinus').addEventListener('click', () => {
  if (cartItems > 0) {
    cartItems--;
    updateCartUI();
  }
});

// --- Mouse Move Parallax (Subtle) ---
const hero = document.getElementById('hero');
const heroImage = document.getElementById('heroImage');

hero.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 10px move
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  
  heroImage.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05)`;
});

hero.addEventListener('mouseleave', () => {
  heroImage.style.transform = `translate3d(0, 0, 0) scale(1)`;
  heroImage.style.transition = `transform 0.5s ease`;
});

hero.addEventListener('mouseenter', () => {
  heroImage.style.transition = `none`;
});
