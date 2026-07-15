const ordersContainer = document.getElementById('orders-container');
const ordersAlert = document.getElementById('alert-box');

async function loadOrders() {
  if (!isLoggedIn()) {
    ordersContainer.innerHTML = '';
    ordersAlert.innerHTML = `<div class="alert error">Please <a href="login.html?redirect=myorders.html">log in</a> to view your orders.</div>`;
    return;
  }

  try {
    const orders = await apiFetch('/orders/myorders');
    if (!orders.length) {
      ordersContainer.innerHTML = '<div class="empty-state">You have no orders yet. <br/><a href="index.html">Start shopping →</a></div>';
      return;
    }

    ordersContainer.innerHTML = orders
      .map(
        (order) => `
      <div class="card" style="margin-bottom:16px; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Order #${order._id.slice(-8).toUpperCase()}</strong>
          <span class="order-status">${order.status}</span>
        </div>
        <p style="color:#6b7280; font-size:0.85rem; margin:6px 0;">
          Placed on ${new Date(order.createdAt).toLocaleDateString()} &middot;
          Shipping to ${order.shippingAddress.city}, ${order.shippingAddress.country}
        </p>
        <ul style="margin:8px 0; padding-left:18px;">
          ${order.orderItems
            .map((item) => `<li>${item.name} &times; ${item.qty} — $${(item.price * item.qty).toFixed(2)}</li>`)
            .join('')}
        </ul>
        <div style="text-align:right; font-weight:700;">Total: $${order.totalPrice.toFixed(2)}</div>
      </div>
    `
      )
      .join('');
  } catch (err) {
    ordersContainer.innerHTML = `<div class="empty-state">Could not load orders: ${err.message}</div>`;
  }
}

loadOrders();
