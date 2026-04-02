/* ===== SupplyBridge — Global JS ===== */

// ---- Custom Cursor ----
(function(){
  const c1 = document.getElementById('cur');
  const c2 = document.getElementById('cur2');
  if (!c1 || !c2) return;
  let mx = -100, my = -100;
  let tx = -100, ty = -100;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    c1.style.left = mx + 'px'; c1.style.top = my + 'px';
  });
  (function loop() {
    tx += (mx - tx) * .12;
    ty += (my - ty) * .12;
    c2.style.left = tx + 'px'; c2.style.top = ty + 'px';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mousedown', () => { c1.classList.add('click'); c2.classList.add('click'); });
  document.addEventListener('mouseup', () => { c1.classList.remove('click'); c2.classList.remove('click'); });
})();

// ---- Mobile Menu ----
(function(){
  const ham = document.querySelector('.ham');
  const mob = document.querySelector('.mob');
  const mobX = document.querySelector('.mob-x');
  if (!ham || !mob) return;
  ham.addEventListener('click', () => mob.classList.add('open'));
  mobX.addEventListener('click', () => mob.classList.remove('open'));
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));
})();

// ---- Active Nav Link ----
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mob a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

// ---- Check Login State on All Pages ----
(function(){
  const user = JSON.parse(localStorage.getItem('sb_user') || sessionStorage.getItem('sb_user') || 'null');
  const signInLinks = document.querySelectorAll('.pill-g[href*="login"], .pill-g[href*="contact"]');
  
  if (user?.loggedIn) {
    signInLinks.forEach(link => {
      link.textContent = 'My Account';
      link.href = '#account';
    });
  }
})();

// ---- Cart Badge ----
function updateCartBadge() {
  const items = getCart();
  const total = items.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = total;
    b.style.display = total > 0 ? 'flex' : 'none';
  });
}

// ---- Cart Helpers ----
function getCart() {
  return JSON.parse(localStorage.getItem('sb_cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('sb_cart', JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += item.qty || 1;
  } else {
    cart.push({ ...item, qty: item.qty || 1 });
  }
  saveCart(cart);
  showToast(`${item.name} added to cart`, '✓');
}
function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}
function clearCart() {
  localStorage.removeItem('sb_cart');
  updateCartBadge();
  renderCart();
}

// ---- Render Cart Page ----
function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSummaryContainer = document.getElementById('cart-summary');
  const emptyCartEl = document.getElementById('empty-cart');
  const filledCartEl = document.getElementById('filled-cart');
  
  if (!cartItemsContainer) return;
  
  const cart = getCart();
  
  if (cart.length === 0) {
    if (emptyCartEl) emptyCartEl.style.display = 'block';
    if (filledCartEl) filledCartEl.style.display = 'none';
    return;
  }
  
  if (emptyCartEl) emptyCartEl.style.display = 'none';
  if (filledCartEl) filledCartEl.style.display = 'block';
  
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji || '📦'}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toLocaleString()} EGP × ${item.qty}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">✕</button>
    </div>
  `).join('');
  
  const subtotal = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  if (cartSummaryContainer) {
    cartSummaryContainer.innerHTML = `
      <div class="cart-summary-row"><span>Subtotal</span><span>${subtotal.toLocaleString()} EGP</span></div>
      <div class="cart-summary-row"><span>Estimated Items</span><span>${cart.reduce((s,i)=>s+i.qty,0)}</span></div>
      <div class="cart-summary-row"><span>Total</span><span>${subtotal.toLocaleString()} EGP</span></div>
      <p style="color:var(--text-muted);font-size:.8rem;margin-top:1rem;line-height:1.6">No payment is collected here. This is a bulk order request. Our team will connect you with the suppliers to finalise pricing and delivery.</p>
    `;
  }
}

// ---- Toast ----
function showToast(msg, icon = '✓') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.innerHTML = `<span id="toast-icon"></span><span id="toast-msg"></span>`;
    document.body.appendChild(t);
  }
  t.querySelector('#toast-icon').textContent = icon;
  t.querySelector('#toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ---- Scroll Reveal ----
(function(){
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = `floatIn .6s ${e.target.dataset.delay || '0s'} ease both`;
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  els.forEach(el => { el.style.opacity = '0'; obs.observe(el); });
})();

// ---- Run on Load ----
document.addEventListener('DOMContentLoaded', function(){
  updateCartBadge();
  renderCart();
});