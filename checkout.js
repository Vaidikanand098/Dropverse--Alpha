// checkout.js
import { db } from "./firebase-config.js";
import { ref, push, set } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-database.js";

function placeOrder(userData, cartItems, total) {
  const orderRef = push(ref(db, "orders/"));
  set(orderRef, {
    user: userData,
    cart: cartItems,
    total: total,
    paymentStatus: "Pending",
    timestamp: new Date().toISOString(),
  }).then(() => {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    window.location.href = "order-success.html";
  }).catch((err) => {
    console.error("Error saving order:", err);
    alert("Something went wrong. Please try again.");
  });
}

const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItemsContainer = document.getElementById("cart-items");
const totalAmount = document.getElementById("total-amount");

function renderCartItems() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const div = document.createElement("div");
    div.textContent = `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}`;
    cartItemsContainer.appendChild(div);
    total += item.price * item.quantity;
  });

  totalAmount.textContent = `₹${total}`;
}

function placeOrder() {
  alert("Thank you for your order! 😊");
  localStorage.removeItem("cart");
  window.location.href = "index.html"; // back to home
}

renderCartItems();
