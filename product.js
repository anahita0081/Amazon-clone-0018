
// PRODUCT DETAILS PAGE


// Get selected product id
const selectedId = Number(localStorage.getItem("selectedProduct"));

// Find product
const product = products.find(item => item.id === selectedId);

// Get cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count
function updateCartCount() {

    const cartCount = document.getElementById("cartCount");

    if(cartCount){
        cartCount.textContent = cart.length;
    }

}

updateCartCount();


// If product exists
if(product){

    document.getElementById("productImage").src = product.image;

    document.getElementById("productName").textContent = product.name;

    document.getElementById("productPrice").textContent =
    "₹" + product.price;

    document.getElementById("productDescription").textContent =
        product.description;

}


// Add To Cart Button
const addCartBtn = document.getElementById("addCartBtn");

addCartBtn.addEventListener("click",function(){

    cart.push(product);

    localStorage.setItem("cart",JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart!");

});


// Back To Top
const backTop = document.querySelector(".footer-top");

if(backTop){

    backTop.addEventListener("click",function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}