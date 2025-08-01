const body = document.querySelector("body");
const right_nav = document.querySelector(".right__nav");
const navContainer = document.querySelector(".nav__container");
const largeimage = document.querySelector(".large__image");
const smallimages = document.querySelector(".small__image");
const carousel = document.querySelector(".carousel");
const mobile_nav = document.querySelector(".mobile__nav");
const slide = document.querySelector(".slide");
const left__btn = document.querySelector(".left__btn");
const right__btn = document.querySelector(".right__btn");
//

// navbar
window.onscroll = function scrolling() {
  if (document.documentElement.scrollTop > 50) {
    navContainer.classList.add("active");
  } else {
    navContainer.classList.remove("active");
  }
};

mobile_nav.addEventListener("click", () => {
  right_nav.classList.add("menu");
});

right_nav.addEventListener("mouseleave", () => {
  right_nav.classList.remove("menu");
});

// register

document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const firstName = document.getElementById("first-name").value;
      const lastName = document.getElementById("last-name").value;
      const email = document.getElementById("email").value;

      localStorage.setItem("first_name", firstName);
      localStorage.setItem("last_name", lastName);
      localStorage.setItem("email", email);

      window.location.href = "profile.html";
    });
  } else {
    console.error("Register form not found.");
  }
});

// profile

const storedFirstName = localStorage.getItem("first_name");
const storedLastName = localStorage.getItem("last_name");
const storedemail = localStorage.getItem("email");

document.getElementById("profile-first-name").textContent = storedFirstName;
document.getElementById("profile-last-name").textContent = storedLastName;
document.getElementById("profile-email").textContent = storedemail;
