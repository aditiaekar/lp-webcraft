// --- 1. SCROLL REVEAL ANIMATION ---
// Membuat elemen muncul perlahan saat di-scroll
function reveal() {
  var reveals = document.querySelectorAll(".reveal");
  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 150;
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}
window.addEventListener("scroll", reveal);
// Trigger sekali saat load
reveal();

// --- 2. CAROUSEL FUNCTIONALITY ---
const track = document.getElementById("track");
const cards = Array.from(track.children);
const nav = document.getElementById("carouselNav");

// Buat dot navigasi
cards.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.classList.add("nav-dot");
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => moveToSlide(index));
  nav.appendChild(dot);
});

const dots = Array.from(nav.children);
let currentSlide = 0;

function moveToSlide(targetIndex) {
  const cardWidth = cards[0].getBoundingClientRect().width;
  track.style.transform = "translateX(-" + cardWidth * targetIndex + "px)"; // Hapus cardWidth * 1 (gap tidak dihitung di sini karena min-width 100%)

  // Update dots
  dots[currentSlide].classList.remove("active");
  dots[targetIndex].classList.add("active");
  currentSlide = targetIndex;
}

// Auto slide sederhana
setInterval(() => {
  let nextSlide = (currentSlide + 1) % cards.length;
  moveToSlide(nextSlide);
}, 5000);

// Adjust resize
window.addEventListener("resize", () => {
  moveToSlide(currentSlide);
});
