const images = [
    "images/new laptops .png",
    "images/new headphones.png",
    "images/tablets pic.png",

  ];

  let currentImage = 0;
  let intervalId;
  
  function startSlide() {
    const imgElement = document.getElementById("slideImage");
    intervalId = setInterval(() => {
      currentImage = (currentImage + 1) % images.length;
      imgElement.src = images[currentImage];
    }, 2000);
  }

  function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
  
    // Example redirects (you can change these based on your site structure)
    if (query.includes("laptop")) {
      window.location.href = "laptops.html";
    } else if (query.includes("mobile") || query.includes("phone")) {
      window.location.href = "mobiles.html";
    } else if (query.includes("camera")) {
      window.location.href = "cameras.html";
    } else if (query.includes("tablet")) {
      window.location.href = "tablets.html";
    } else if (query) {
      alert("No results found for: " + query);
    }
  }

  
  
 