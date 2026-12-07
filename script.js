// ==============================
// CATEGORY FILTER
// ==============================

const categoryFilter = document.getElementById("category-filter");

const productContainer = document.querySelector(".product-container");

const productCards = document.querySelectorAll(".product-card");


categoryFilter.addEventListener("change", function () {

    const selectedCategory = categoryFilter.value;

    productCards.forEach(function (card) {

        const productCategory = card.getAttribute("data-category");

        if (selectedCategory === "all" || selectedCategory === productCategory) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// ==============================
// ADD TO CART
// ==============================

const cartCount = document.getElementById("cart-count");

const cartButtons = document.querySelectorAll(".add-to-cart");

let count = 0;


cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        count++;

        cartCount.textContent = count;

        button.textContent = "Added ✓";

        button.style.backgroundColor = "#16a34a";

        setTimeout(function () {

            button.textContent = "Add to Cart";

            button.style.backgroundColor = "";

        }, 1000);

    });

});


// ==============================
// PRICE SORTING
// ==============================

const priceSort = document.getElementById("price-sort");


priceSort.addEventListener("change", function () {

    const sortValue = priceSort.value;

    const cards = Array.from(productCards);

    cards.sort(function (a, b) {

        const priceA = parseInt(a.querySelector(".price").textContent.replace(/[^\d]/g, ""));

        const priceB = parseInt(b.querySelector(".price").textContent.replace(/[^\d]/g, ""));

        if (sortValue === "low-high") {

            return priceA - priceB;

        } else if (sortValue === "high-low") {

            return priceB - priceA;

        } else {

            return 0;

        }

    });

    cards.forEach(function (card) {

        productContainer.appendChild(card);

    });

});


// ==============================
// PRODUCT DETAILS MODAL
// ==============================

const modal = document.getElementById("product-modal");

const modalImage = document.getElementById("modal-image");

const modalTitle = document.getElementById("modal-title");

const modalPrice = document.getElementById("modal-price");

const modalRating = document.getElementById("modal-rating");

const closeModal = document.getElementById("close-modal");

const detailButtons = document.querySelectorAll(".view-details");


detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const card = button.closest(".product-card");

        const image = card.querySelector("img").src;

        const title = card.querySelector("h3").textContent;

        const price = card.querySelector(".price").textContent;

        const rating = card.querySelector(".rating").textContent;


        modalImage.src = image;

        modalTitle.textContent = title;

        modalPrice.textContent = "Price: " + price;

        modalRating.textContent = rating;


        modal.style.display = "flex";

    });

});


// Close Modal

closeModal.addEventListener("click", function () {

    modal.style.display = "none";

});


// Close Modal by clicking outside

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});