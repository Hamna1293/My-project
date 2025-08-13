function getProductById(id) {
  return products.find(p => p.id === id);
}

function displayProductDetails() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  const product = getProductById(productId);

  if (!product) {
    document.getElementById("product-details").innerHTML = "<p>Product not found.</p>";
    return;
  }

  const mainImage = `<img src="${product.images[0]}" alt="${product.name}" class="main-product-image">`;

  const thumbnails = product.images.map(img =>
    `<img src="${img}" alt="${product.name}" class="thumbnail" onclick="changeMainImage('${img}')">`
  ).join("");

  const colors = product.colors.map(color =>
    `<span class="color-box" style="background-color:${color};"></span>`
  ).join("");

  const html = `
    <div class="product-images">
      ${mainImage}
      <div class="thumbnail-gallery">${thumbnails}</div>
    </div>
    <div class="product-info">
      <h2>${product.name}</h2>
      <p class="product-price">$${product.price}</p>
      <div class="color-options"><strong>Colors:</strong> ${colors}</div>
      <button onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.images[0]}')">Add to Cart</button>
    </div>
  `;

  document.getElementById("product-details").innerHTML = html;
}

function changeMainImage(imageSrc) {
  document.querySelector(".main-product-image").src = imageSrc;
}

function addToCart(productId) {
  const product = productData.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Item added to cart!");
}

// product-detail.js

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Load product data from products.js or product-data.js
// (make sure this file is loaded BEFORE this script in HTML)
if (productId && products) {
  const product = products.find(p => p.id === productId);

  if (product) {
    // Update product details in HTML
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = `$${product.price}`;
    document.getElementById('main-product-image').src = product.images[0];

    // Add other images (thumbnails, color options, etc.) here as needed
  } else {
    console.error('Product not found');
  }
} else {
  console.error('Invalid product ID or missing product data');
}
