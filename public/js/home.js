const grid = document.getElementById('product-grid');
const alertBox = document.getElementById('alert-box');
const searchInput = document.getElementById('search-input');

function renderProducts(products) {
  if (!products.length) {
    grid.innerHTML = '<div class="empty-state">No products found.</div>';
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
    <div class="card">
      <a href="product.html?id=${p._id}">
        <img src="${p.image}" alt="${p.name}" />
      </a>
      <div class="card-body">
        <h3><a href="product.html?id=${p._id}" style="color:inherit; text-decoration:none;">${p.name}</a></h3>
        <span class="price">$${p.price.toFixed(2)}</span>
        <span class="stock">${p.countInStock > 0 ? p.countInStock + ' in stock' : 'Out of stock'}</span>
        <button class="btn" ${p.countInStock === 0 ? 'disabled' : ''} onclick='quickAdd(${JSON.stringify(p)})'>
          ${p.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `
    )
    .join('');
}

function quickAdd(product) {
  addToCart(product, 1);
  alertBox.innerHTML = `<div class="alert success">Added "${product.name}" to cart.</div>`;
  setTimeout(() => (alertBox.innerHTML = ''), 2000);
}

async function loadProducts(keyword = '') {
  try {
    const query = keyword ? `?keyword=${encodeURIComponent(keyword)}` : '';
    const products = await apiFetch(`/products${query}`);
    renderProducts(products);
  } catch (err) {
    grid.innerHTML = `<div class="empty-state">Could not load products: ${err.message}</div>`;
  }
}

let searchTimeout;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => loadProducts(e.target.value), 350);
});

loadProducts();
