console.log("Salom, JavaScript ishlamoqda");
const button = document.querySelector("#myButton");

button.addEventListener("click", function() {
    alert("Siz tugmani bosdingiz!");
});
const darkBtn = document.querySelector("#darkModeBtn");
const body = document.querySelector("body");

darkBtn.addEventListener("click", function() {
    body.classList.toggle("dark-mode");
});