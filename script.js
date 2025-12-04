// Toggle class active
const navbarNav = document.querySelector(".navbar-nav");

// Hilangkan kelas active ketika hamburger menu di klik
// Perbaikan: 'oneclick' diubah menjadi 'onclick'
document.querySelector("#hamburger-menu").onclick = (e) => {
  navbarNav.classList.toggle("active");
  // Mencegah default action untuk link
  e.preventDefault();
};
// === NAVBAR ACTIVE AUTOMATIC ON SCROLL === //
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar-nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((sec) => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      current = id;
    }
  });

  navLinks.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

// Tutup navbar saat mengklik di luar elemen
document.addEventListener("click", function (e) {
  if (
    !document.querySelector("#hamburger-menu").contains(e.target) &&
    !navbarNav.contains(e.target)
  ) 
  {
    navbarNav.classList.remove("active");
  }
});

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides((slideIndex += n));
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

// === SLIDESHOW BACKGROUND HERO ANIMASI === //
const heroSection = document.querySelector(".hero");

// Gambar slideshow background
const bgImages = [
  "img/pm.png",
];

let bgIndex = 0;

function changeBackground() {
  bgIndex = (bgIndex + 1) % bgImages.length;
  heroSection.style.backgroundImage = `url('${bgImages[bgIndex]}')`;
}

setInterval(changeBackground, 8000); // 8 detik berganti otomatis


// === PARALLAX MENGIKUTI GERAKAN MOUSE === //
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  heroSection.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

