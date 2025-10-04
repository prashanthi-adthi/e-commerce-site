// ===== SHOPSMART E-COM SCRIPT =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===== Add to Cart =====
function addToCart(productId) {
  const products = [
    { id: 1, name: "Wireless Headphones", price: 59.99, image: "images/headphones.jpg" },
    { id: 2, name: "Smartwatch", price: 149.99, image: "images/smartwatch.jpg" },
    { id: 3, name: "Laptop Pro", price: 999.99, image: "images/laptop.jpg" },
    { id: 4, name: "Men's Jacket", price: 120.0, image: "images/jacket.jpg" },
    { id: 5, name: "Fit & Flare Dress", price: 60.99, image: "images/dress.jpg" },
    { id: 6, name: "Comfort Sofa", price: 499.99, image: "images/sofa.jpg" },
    { id: 7, name: "Wooden Table", price: 199.99, image: "images/table.jpg" },
    { id: 8, name: "Skincare Kit", price: 39.99, image: "images/skincare.jpg" },
    { id: 9, name: "Lipstick Set", price: 25.99, image: "images/lipstick.jpg" },
  ];

  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  alert(`${product.name} added to cart!`);
}

// ===== Save Cart =====
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDisplay();
  updateCheckoutSummary();
}

// ===== Remove Item =====
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

// ===== Update Quantity =====
function updateQuantity(productId, newQty) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = parseInt(newQty);
    if (item.quantity <= 0) removeFromCart(productId);
  }
  saveCart();
}

// ===== Cart Page Display =====
function updateCartDisplay() {
  const cartContainer = document.getElementById("cart-container");
  const cartTotalElement = document.getElementById("cart-total");

  if (!cartContainer || !cartTotalElement) return;

  cartContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td> ${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td><input type="number" min="1" value="${item.quantity}" 
          onchange="updateQuantity(${item.id}, this.value)"></td>
      <td>$${subtotal.toFixed(2)}</td>
      <td><button class="remove-btn" onclick="removeFromCart(${item.id})">X</button></td>
    `;
    cartContainer.appendChild(row);
  });

  cartTotalElement.textContent = `Total: $${total.toFixed(2)}`;
}

// ===== Checkout Summary Display =====
function updateCheckoutSummary() {
  const summaryTable = document.getElementById("checkout-summary");
  const checkoutTotalElement = document.getElementById("checkout-total");

  if (!summaryTable || !checkoutTotalElement) return;

  summaryTable.innerHTML = `<tr><th>Product</th><th>Qty</th><th>Subtotal</th></tr>`;
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>$${subtotal.toFixed(2)}</td>
    `;
    summaryTable.appendChild(row);
  });

  checkoutTotalElement.textContent = `Total: $${total.toFixed(2)}`;
}

// ===== Checkout Form Handling =====
document.addEventListener("DOMContentLoaded", () => {
  const checkoutForm = document.getElementById("checkout-form");
  const orderMessage = document.getElementById("order-message");

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const address = document.getElementById("address").value;
      const payment = document.getElementById("payment").value;

      if (!name || !email || !address || !payment) {
        alert("Please fill all fields.");
        return;
      }

      orderMessage.textContent = "Thank you, " + name + "! Your order has been placed successfully.";
      cart = []; // empty cart
      saveCart();
      checkoutForm.reset();
    });
  }

  // Newsletter
  const newsletterForm = document.querySelector(".newsletter form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector("input[type='email']");
      if (emailInput.value) {
        alert(`Thanks for subscribing, ${emailInput.value}!`);
        emailInput.value = "";
      }
    });
  }

  // Update views
  updateCartDisplay();
  updateCheckoutSummary();
});
// Update cart counter in header
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }
}

// Call inside saveCart()
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDisplay();
  updateCheckoutSummary();
  updateCartCount(); // NEW
}

// Call on DOM load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});
