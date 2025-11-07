// Toggle hamburger menu
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// Toggle dropdown bij klik op Services
const dropBtn = document.querySelector(".dropbtn");
const dropdown = document.querySelector(".dropdown");

dropBtn.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.toggle("open");
});
