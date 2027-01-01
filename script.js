
// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Automatic year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Rotating hero text
const words = [
    "Python Developer.",
    "Data Analyst.",
    "Problem Solver.",
    "Technology Enthusiast."
];

const rotatingWord = document.getElementById("rotating-word");

let wordIndex = 0;

setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    rotatingWord.textContent = words[wordIndex];
}, 2200);
