
// AMAZON CLONE SCRIPT
const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartCount = document.getElementById("cartCount");


let cart = JSON.parse(localStorage.getItem("cart")) || [];


function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

updateCartCount();

// Display Products

function displayProducts(productList) {

    if (!productContainer) return;

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="card-content">

                <h3>${product.name}</h3>

                <div class="price">
                    ₹${product.price}
                </div>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button
                    class="view-btn"
                    onclick="viewProduct(${product.id})">
                    View Details
                </button>

            </div>
        `;

        productContainer.appendChild(card);

    });

}

displayProducts(products);

// Search Products


function searchProducts() {

    const text = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(text)

    );

    displayProducts(filteredProducts);

}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("keyup", function(event){

    if(event.key==="Enter"){
        searchProducts();
    }

});

// Add To Cart

function addToCart(id){

    const product = products.find(item => item.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart!");

}

// View Product

function viewProduct(id){

    localStorage.setItem("selectedProduct", id);

    window.location.href = "product.html";

}

// Back To Top Button

const backTop = document.querySelector(".footer-top");

if(backTop){

    backTop.addEventListener("click",function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

// Hero Button

const heroButton = document.querySelector(".hero button");

if(heroButton){

    heroButton.addEventListener("click",function(){

        window.scrollTo({

            top:650,

            behavior:"smooth"

        });

    });

}