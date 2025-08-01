// Home page ...................................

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

// first section carousel setInterval
const arr = [
  {
    sora: "images/airpod.png",
    paragraph: "Airpods",
  },

  {
    sora: "images/Airpods.png",
    paragraph: "Airpods",
  },

  {
    sora: "images/Laptop.png",
    paragraph: "Laptops",
  },

  {
    sora: "images/smartphone.png",
    paragraph: "Smartphones",
  },

  {
    sora: "images/Smartphones.png",
    paragraph: "iPhones",
  },
];

const bgImg = document.querySelector(".bg-img");
const firstpara = document.querySelector(".caption");

let x = 0;
setInterval(function () {
  bgImg.src = arr[x].sora;
  firstpara.innerHTML = arr[x].paragraph;
  x++;
  if (x >= arr.length) {
    x = 0;
  }
}, 3000);

// buttons for carousel

const left_btn = document.querySelector(".left__btn");
const right_btn = document.querySelector(".right__btn");

left__btn.addEventListener("click", () => {
  bgImg.src = arr[x].sora;
  firstpara.innerHTML = arr[x].paragraph;
  x++;
  if (x >= arr.length) {
    x = 0;
  }
});

right__btn.addEventListener("click", () => {
  bgImg.src = arr[x - 1].sora;
  firstpara.innerHTML = arr[x - 1].paragraph;
  x++;
  if (x >= arr.length) {
    x = 0;
  }
});

// small button to scroll up
const Lookup = document.querySelector(".scroll");

Lookup.addEventListener("click", up);

function up() {
  window.scrollTo(0, 0);
}
