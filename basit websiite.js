
  // 2) Wire up buttons
  document.addEventListener("DOMContentLoaded", () => {
    // search
    document.getElementById("search-btn")
            .addEventListener("click", handleSearch);
    document.getElementById("search-input")
            .addEventListener("keypress", e => {
              if (e.key === "Enter") handleSearch();
            });
  
    // user popup (requires your signup.js/openPopup implementation)
    document.getElementById("user-btn")
            .addEventListener("click", openPopup);
  
    // cart click
    document.getElementById("cart-btn")
            .addEventListener("click", () => {
              window.location.href = "cart.html";
            });
  });
  // Cart icon should go to cart.html (already done via anchor tag)

// Optional: Handle header interactions
document.addEventListener("DOMContentLoaded", function () {
    console.log("Header loaded and ready");
  
    // (If you later add dropdowns or dynamic header features, handle here)
  });
  // Check login status and update UI
document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const isLoggedIn = localStorage.getItem("isLoggedIn");
  
    if (user && isLoggedIn === "true") {
      const tooltip = document.querySelector(".tooltip");
      if (tooltip) {
        tooltip.textContent = `Welcome, ${user.name.split(" ")[0]}`;
      }
    }
  });
  function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
  
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
  
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
  }
  document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("signup-popup");
    const form = document.getElementById("signup-form");
  
    // Show popup if user data not found in localStorage
    if (!localStorage.getItem("user")) {
      popup.classList.add("active");
      document.body.style.overflow = "hidden"; // disable background scroll
    }
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const password = form.querySelector("#password").value;
  
      // Simple validation (HTML required attributes also help)
      if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
      }
  
      // Save user data in localStorage
      const user = { name, email, password };
      localStorage.setItem("user", JSON.stringify(user));
  
      // Hide popup and enable scroll
      popup.classList.remove("active");
      document.body.style.overflow = "auto";
  
      alert("Signup successful! Welcome, " + name);
    });
  });
  