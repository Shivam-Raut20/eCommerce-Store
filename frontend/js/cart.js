const cartItemsDiv = document.getElementById('cartItems');
const totalPriceSpan = document.getElementById('totalPrice');
const placeOrderBtn = document.getElementById('placeOrder');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
const userEmail = localStorage.getItem('userEmail');

function renderCart() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <p>${item.name} - $${item.price} x ${item.quantity}
            <button onclick="removeItem(${index})">Remove</button></p>
        `;
        cartItemsDiv.appendChild(div);
        total += item.price * item.quantity;
    });
    totalPriceSpan.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

placeOrderBtn.addEventListener('click', async () => {
    if (!userEmail) return alert('Please login first');

    const res = await fetch('http://localhost:5000/api/orders/place', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userEmail,
            products: cart,
            totalPrice: cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
        })
    });

    const data = await res.json();
    alert(data.message);
    if (data.message) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    }
});

renderCart();