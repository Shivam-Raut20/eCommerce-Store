const productsDiv = document.getElementById('products');

fetch('http://localhost:5000/api/products')
.then(res => res.json())
.then(products => {
    products.forEach(p => {
        const div = document.createElement('div');
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <p>Price: $${p.price}</p>
            <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
        `;
        productsDiv.appendChild(div);
    });
});

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
}