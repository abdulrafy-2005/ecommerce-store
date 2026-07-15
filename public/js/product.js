const productContainer = document.getElementById('product-container');
const productAlert = document.getElementById('alert-box');

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

let currentProduct = null;
let selectedQty = 1;

function renderProduct(product) {
  currentProduct = product;
  productContainer.innerHTML = `
    <div class="product-detail">
      <img src="${product.image}" alt="${product.name}" />
      <div class="info">
        <h1>${product.name}</h1>
        <p style="color:#6b7280;">${product.description}</p>
        <p class="price" style="font-size:1.4rem;">$${product.price.toFixed(2)}</p>
        <p class="stock">${product.countInStock > 0 ? product.countInStock + ' in stock' : 'Out of stock'}</p>
        ${
          product.countInStock > 0
            ? `
          <div class="qty-selector">
            <button onclick="changeQty(-1)">-</button>
            <span id="qty-display">1</span>
            <button onclick="changeQty(1)">+</button>
          </div>
          <button class="btn" onclick="handleAddToCart()">Add to Cart</button>
        `
            : `<button class="btn" disabled>Out of Stock</button>`
        }
        <div style="margin-top:16px;">
          <a href="index.html" class="btn secondary">&larr; Back to products</a>
        </div>
      </div>
    </div>
  `;
}

function changeQty(delta) {
  const max = currentProduct.countInStock;
  selectedQty = Math.min(Math.max(1, selectedQty + delta), max);
  document.getElementById('qty-display').textContent = selectedQty;
}

function handleAddToCart() {
  addToCart(currentProduct, selectedQty);
  productAlert.innerHTML = `<div class="alert success">Added ${selectedQty} x "${currentProduct.name}" to cart.</div>`;
  setTimeout(() => (productAlert.innerHTML = ''), 2000);
}

async function loadProduct() {
  const id = getProductIdFromUrl();
  if (!id) {
    productContainer.innerHTML = '<div class="empty-state">No product specified.</div>';
    return;
  }
  try {
    const product = await apiFetch(`/products/${id}`);
    renderProduct(product);
  } catch (err) {
    productContainer.innerHTML = `<div class="empty-state">Could not load product: ${err.message}</div>`;
  }
}

loadProduct();
