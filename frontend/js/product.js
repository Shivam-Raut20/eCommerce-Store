const productDiv = document.getElementById('productDetails');

// Get product name from URL query, e.g., product.html?name=Product1
const urlParams = new URLSearchParams(window.location.search);
const productName = urlParams.get('name');

async function loadProduct() {
    const res = await fetch('http://localhost:5000/api/products');
    const products = await res.json();

    const product = products.find(p => p.name === productName);
    if (!product) {
        productDiv.innerHTML = '<p>Product not found</p>';
        return;
    }

    productDiv.innerHTML = `
        <h2>${product.name}</h2>
        <img src="${product.image}" alt="${product.name}" style="max-width:300px;"><br>
        <p>${product.description}</p>
        <p>Price: $${product.price}</p>
        <button onclick="addToCart(${product.price}, '${product.name}')">Add to Cart</button>
    `;
}

function addToCart(price, name) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
}

function goBack() {
    window.location.href = 'index.html';
}

loadProduct();