const productList = document.getElementById('product-list');
const form = document.getElementById('productForm');

// Fetch products from backend
async function loadProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();

  productList.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `<h3>${p.name}</h3>
                     <p>Price: ₹${p.price}</p>
                     <p>Category: ${p.category}</p>`;
    productList.appendChild(div);
  });
}

// Add new product
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const price = document.getElementById('price').value;
  const category = document.getElementById('category').value;

  await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price, category })
  });

  form.reset();
  loadProducts();
});

// Load products on start
loadProducts();
