document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("Checkout-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const name = form.elements["name"].value;
    const email = form.elements["email"].value;
    const phone = form.elements["phone"].value;
    const address = form.elements["address"].value;

    // Create order object
    const orderData = {
      name: name,
      email: email,
      phone: phone,
      address: address,
      timestamp: new Date().toISOString()
    };

    // Save to localStorage
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(orderData);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Optional: clear form
    form.reset();

    // Show success popup
    alert("Your order has been placed!");
  });
});