// Menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const navClose = document.querySelector('.nav-close');

menuToggle.addEventListener('click', () => {
  const shown = nav.style.display === 'flex';
  nav.style.display = shown ? 'none' : 'flex';
  nav.setAttribute('aria-hidden', shown ? 'true' : 'false');
});

// close button inside nav
if(navClose) {
  navClose.addEventListener('click', () => {
    nav.style.display = 'none';
    nav.setAttribute('aria-hidden', 'true');
  });
}

// Simple add-to-cart counter (UI only)
const cartCountEl = document.querySelector('.cart-count');
let cartCount = 0;
document.querySelectorAll('.add-cart').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    cartCount++;
    cartCountEl.textContent = cartCount;
    btn.textContent = 'به سبد اضافه شد';
    btn.disabled = true;
    btn.style.opacity = 0.9;
  });
});

// keyboard accessibility: allow horizontal scrolling via arrow keys on product list
const productList = document.querySelector('.product-list');
productList && productList.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowRight') productList.scrollBy({left: 220, behavior:'smooth'});
  if(e.key === 'ArrowLeft') productList.scrollBy({left: -220, behavior:'smooth'});
});