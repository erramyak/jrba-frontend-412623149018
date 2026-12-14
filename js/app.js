
let products = [];
let selectedCategory = "All";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const status = document.getElementById("status");


async function loadProducts() {
    status.textContent = "Loading products…";

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Could not load products");
        }

        products = await response.json();

        status.textContent = "";

        displayProducts(products);

    } catch (error) {
    console.error("Product loading error:", error);

    status.textContent =
        "Sorry, products could not be loaded. Please refresh.";
}
}

function displayProducts(productList) {
    productGrid.innerHTML = "";

    resultCount.textContent =
        `Showing ${productList.length} of ${products.length} products`;

    if (productList.length === 0) {
        productGrid.innerHTML =
            "<p>No products match your search.</p>";
        return;
    }

    productList.forEach(function(product) {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = `https://placehold.co/300x200?text=${product.id}`;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.textContent = product.price.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

        const stock = document.createElement("p");
        stock.textContent =
            product.inStock ? "In stock" : "Out of stock";

        const button = document.createElement("button");

        if (product.inStock === false) {
            button.textContent = "Out of stock";
            button.disabled = true;
        } else {
            button.textContent = "Add to cart";
            button.disabled = false;

            button.addEventListener("click", function() {
                addToCart(product);
            });
        }

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(price);
        card.appendChild(stock);
        card.appendChild(button);

        productGrid.appendChild(card);
    });
}


function filterProducts() {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filteredProducts);
}


filterButtons.addEventListener("click", function(event) {

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
    }

    selectedCategory = clickedButton.dataset.category;

    const buttons = filterButtons.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.setAttribute(
            "aria-pressed",
            button === clickedButton ? "true" : "false"
        );
    });

    filterProducts();
});


searchInput.addEventListener("input", function() {
    filterProducts();
});


loadProducts();
