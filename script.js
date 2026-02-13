const products = [
    { id: 1, name: "Cool T-Shirt", price: 20 },
    { id: 2, name: "Tech Hoodie", price: 50 },
    { id: 3, name: "Coding Mug", price: 15 }
];

let cart = JSON.parse(localStorage.getItem('myCart')) || [];

function displayProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = products.map(p => `
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateUI();
}

function updateUI() {
    document.getElementById('count').innerText = cart.length;
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = cart.map(item => `<li>${item.name} - $${item.price}</li>`).join('');
    localStorage.setItem('myCart', JSON.stringify(cart));
}

function clearCart() {
    cart = [];
    updateUI();
}

// Initialize the app
displayProducts();
updateUI();