let index = 0;
const slides = document.querySelectorAll(".slides img");

function showSlides() {
    slides.forEach((img, i) => img.style.display = (i === index) ? "block" : "none");
    index = (index + 1) % slides.length;
}

showSlides();
setInterval(showSlides, 3000); // schimbă imaginea la fiecare 3 secunde


// detalii pentru fiecare camera

