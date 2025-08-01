// product page.....................................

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

// Fetch data from API
fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((data) => displayProducts(data))
  .catch((error) => console.error("Error fetching data:", error));

function displayProducts(products) {
  const cardsContainer = document.getElementById("cards-container");

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const title = document.createElement("h2");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    const image = document.createElement("img");
    image.src = product.image;

    const seeMoreButton = document.createElement("button");
    seeMoreButton.textContent = "See More";

    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(image);
    card.appendChild(seeMoreButton);

    cardsContainer.appendChild(card);
  });
}
