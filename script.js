// ==============================
// CATEGORY FILTER
// ==============================

const categoryFilter = document.getElementById("category-filter");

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