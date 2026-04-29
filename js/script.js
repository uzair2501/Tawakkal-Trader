// Simple welcome message
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Tawakkal Traders Website");
});

// Smooth scroll
const links = document.querySelectorAll("a[href^='#']");
links.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

product.images.forEach(img => {
  const image = document.createElement("img");
  image.src = img;
  image.className = "product-img";
  container.appendChild(image);
});



function toggleMenu() {
    document.getElementById("navbar").classList.toggle("show");
}






