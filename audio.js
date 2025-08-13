const products = [
    {
      name: "Noise Cancellation Headphones",
      price: 30.00,
      image1: "images/headphones-noise cancellation.png",
      image2: "images/headphones-noise cancellation2.png",
    },
    {
      name: "Apple Earphones",
      price: 10.00,
      image1: "images/headphone-apple earphones2.png",
      image2: "images/headphones-apple earphones.png",
    },
    {
      name: "Wireless Noise Cancelling",
      price: 40.00,
      image1: "images/headphones-wireless noice cancelling1.png",
      image2: "images/headphones-wireless noise cancelling2.png",
    },
    {
      name: "JBL Earbuds",
      price: 25.00,
      image1: "images/headphones-jbl earpods1.png",
      image2: "images/headphones-jbl earpods2.png",
    },
    {
      name: "Best Wireless Noise Cancelling Headphones",
      price: 40.00,
      image1: "images/headphones-best wireless1.png",
      image2: "images/headphones-best wireless2.png",
    },
    {
      name: "Samsung Galaxy Buds 2 Pro",
      price: 30.00,
      image1: "images/headphones-SAMSUNG Galaxy Buds1 .png",
      image2: "images/headphones-SAMSUNG Galaxy Buds2 .png",
    },
    {
      name: "Evo-Over Ear Wireless Headphones",
      price: 35.00,
      image1: "images/headphones-Over Ear Wireless1.png",
      image2: "images/headphones-Over Ear Wireless2.png",
    },
    {
      name: "ZX series Wired On Ear",
      price: 20.00,
      image1: "images/headphones-Wired On Ear1.png",
      image2: "images/headphones-Wired On Ear2.png",
    },
    {
      name: "Professional Large Diaphragm Headphone",
      price: 25.00,
      image1: "images/headphones-Professional Large Diaphragm1.png",
      image2: "images/headphones-Professional Large Diaphragm2.png",
    },
  ];
  
  const grid = document.getElementById("productGrid");
  
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
  
    card.innerHTML = `
      <div class="image-slider">
        <img src="${product.image1}" alt="${product.name}" class="first" />
        <img src="${product.image2}" alt="${product.name}" class="second" />
      </div>
      <div class="product-details">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
      </div>
    `;
  
    grid.appendChild(card);
  });
  