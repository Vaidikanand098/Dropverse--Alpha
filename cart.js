// cart.js

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  alert(`${product.name} added to cart!`);
  updateCartDisplay(); // Update display if on cart page
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartDisplay();
}

function updateQuantity(productId, newQuantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = parseInt(newQuantity);
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
    }
  }
  updateCartDisplay();
}

function calculateCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function renderCartItems() {
  const cartItemsContainer = document.getElementById('cart-items-container');
  if (!cartItemsContainer) return; // Exit if not on the cart page

  cartItemsContainer.innerHTML = ''; // Clear existing items

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align: center; color: #ccc;">Your cart is empty.</p>';
    document.getElementById('cart-total-amount').textContent = '₹0.00';
    return;
  }

  cart.forEach(item => {
    const cartItemDiv = document.createElement('div');
    cartItemDiv.className = 'cart-item';
    cartItemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>₹${item.price.toFixed(2)} x 
           <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
        </p>
      </div>
      <p style="color: #00ffd1; font-weight: bold;">₹${(item.price * item.quantity).toFixed(2)}</p>
      <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartItemsContainer.appendChild(cartItemDiv);
  });

  document.getElementById('cart-total-amount').textContent = `₹${calculateCartTotal().toFixed(2)}`;
}

function updateCartDisplay() {
  // This function is called whenever the cart changes.
  // It checks if the current page is cart.html and updates it.
  if (window.location.pathname.includes('cart.html')) {
    renderCartItems();
  }
}

// Initial rendering if on cart page when loaded
document.addEventListener('DOMContentLoaded', updateCartDisplay);