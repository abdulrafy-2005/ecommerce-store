const cartContainer = document.getElementById('cart-container');
const checkoutSection = document.getElementById('checkout-section');
const cartAlert = document.getElementById('alert-box');
const checkoutForm = document.getElementById('checkout-form');

function renderCart() {
  const cart = getCart();

  if (!cart.length) {
    cartContainer.innerHTML = '<div class="empty-state">Your cart is empty. <br/><a href="index.html">Go shopping →</a></div>';
    checkoutSection.style.display = 'none';
    return;
  }

  const rows = cart
    .map(
      (item) => `
    <tr>
      <td class="cart-item"><img src="${item.image}" alt="${item.name}" /></td>
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <div class="qty-selector">
          <button onclick="handleQtyChange('${item.productId}', ${item.qty - 1})">-</button>
          <span>${item.qty}</span>
          <button onclick="handleQtyChange('${item.productId}', ${item.qty + 1})">+</button>
        </div>
      </td>
      <td>$${(item.price * item.qty).toFixed(2)}</td>
      <td><button class="btn danger" onclick="handleRemove('${item.productId}')">Remove</button></td>
    </tr>
  `
    )
    .join('');

  cartContainer.innerHTML = `
    <table>
      <thead>
        <tr><th>Image</th><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="summary-box">
      <div class="row"><span>Items</span><span>${getCartCount()}</span></div>
      <div class="row total"><span>Total</span><span>$${getCartTotal().toFixed(2)}</span></div>
    </div>
  `;

  checkoutSection.style.display = 'block';
}

function handleQtyChange(productId, newQty) {
  updateCartItemQty(productId, newQty);
  renderCart();
}

function handleRemove(productId) {
  removeFromCart(productId);
  renderCart();
}

checkoutForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  cartAlert.innerHTML = '';

  if (!isLoggedIn()) {
    cartAlert.innerHTML = '<div class="alert error">Please log in before placing an order.</div>';
    setTimeout(() => (window.location.href = 'login.html?redirect=cart.html'), 1200);
    return;
  }

  const cart = getCart();
  if (!cart.length) return;

  const shippingAddress = {
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    postalCode: document.getElementById('postalCode').value.trim(),
    country: document.getElementById('country').value.trim(),
  };

  const orderItems = cart.map((item) => ({ productId: item.productId, qty: item.qty }));

  try {
    const order = await apiFetch('/orders', {
      method: 'POST',
      body: JSON.stringify({ orderItems, shippingAddress }),
    });
    clearCart();
    cartAlert.innerHTML = `<div class="alert success">Order placed successfully! Redirecting to your orders...</div>`;
    setTimeout(() => (window.location.href = 'myorders.html'), 1200);
  } catch (err) {
    cartAlert.innerHTML = `<div class="alert error">Could not place order: ${err.message}</div>`;
  }
});

renderCart();
