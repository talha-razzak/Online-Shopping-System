let cartCount = 0;

function addToCart(name, price) {

    cartCount++;

    document.getElementById("cart-count").innerHTML = cartCount;

    alert(name + " added to cart!");
}