console.log("Salom, JavaScript ishlamoqda");

const darkBtn = document.querySelector("#darkModeBtn");
const body = document.querySelector("body");

darkBtn.addEventListener("click", function() {
    body.classList.toggle("dark-mode");
});

const faders = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

faders.forEach(function(el) {
    observer.observe(el);
});
