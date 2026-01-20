document.addEventListener("DOMContentLoaded", () => {
  const navBar = document.getElementById("nav-bar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navBar.classList.add("scrolled");
    } else {
      navBar.classList.remove("scrolled");
    }
  });
});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});