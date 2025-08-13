// search.js

function handleSearch() {
    const query = document.getElementById("search-input").value.toLowerCase();
    localStorage.setItem("searchQuery", query);
    window.location.href = "camera-photo.html"; // all products are shown here
  }
  