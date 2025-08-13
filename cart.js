document.addEventListener("DOMContentLoaded", renderCart);

function renderCart() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const cartContainer = document.getElementById("cart-items");
  const totalPriceElement = document.getElementById("total-price");

  if (!cartContainer || !totalPriceElement) return;

  cartContainer.innerHTML = "";

  let total = 0;

  cartItems.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";

    const img = document.createElement("img");
    img.src = item.images[0]; // first image
    img.alt = item.name;
    img.className = "cart-item-image";

    const name = document.createElement("h4");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = item.price;

    // parse price to add to total
    const numericPrice = parseFloat(item.price.replace("$", ""));
    total += numericPrice;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => removeItem(index);

    itemDiv.appendChild(img);
    itemDiv.appendChild(name);
    itemDiv.appendChild(price);
    itemDiv.appendChild(removeBtn);

    cartContainer.appendChild(itemDiv);
  });

  totalPriceElement.textContent = "$" + total.toFixed(2);
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart(); // re-render
}