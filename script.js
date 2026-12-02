if (typeof emailjs !== "undefined") {
    emailjs.init({
    publicKey: "Sj985RZh_GsBSpela"
});
} 
const menuToggle = document.querySelector(".menu-toggle");

const nav = document.querySelector("nav");

menuToggle.addEventListener("click", function () {

    nav.classList.toggle("active");

});

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("active");

    });

});

let cartCount = 0;
let cartTotal = 0;
const cartItems = [] 

const cartCountDisplay = document.getElementById("cart-count");

const cartItemsDisplay = document.getElementById("cart-items");

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        cartCount++;

        cartCountDisplay.textContent = cartCount;

        const product = button.closest(".product");

        const productId = product.dataset.id;

        const productName = product.querySelector("h3").textContent;

        const productPrice = product.querySelector(".price").textContent;

        const price = parseFloat(productPrice.replace("GHS", "").trim());

        const cartItem = {
        
            id: productId,

            quantity: 1

        });

        cartTotal += price;

        document.getElementById("cart-total").textContent = cartTotal.toFixed(2);

        const item = document.createElement("p");

        item.textContent = productName + " - " + productPrice;

        const removeButton = document.createElement("button");

        removeButton.textContent = "REMOVE";

        removeButton.addEventListener("click", function () {

            cartCount--;

            const index = cartItems.indexOf(cartItem);

            if (index !== -1) {

                cartItems.splice(index, 1);

            } 

            cartTotal -= price

            cartCountDisplay.textContent = cartCount;

            document.getElementById("cart-total").textContent = cartTotal.toFixed(2);

            item.remove();

        });

        item.appendChild(removeButton);

        cartItemsDisplay.appendChild(item);

    });

});

const checkoutButton = document.getElementById("checkout-btn");

checkoutButton.addEventListener("click", function () {

    console.log("Checkout button clicked");

    if (cartCount === 0) {

        alert("Your cart is empty. Add some products first!");

    } else {

        document.getElementById("checkout-form").style.display = "block";

    }

});

const confirmOrderButton = document.getElementById("confirm-order");

console.log("Confirm button connected:", confirmOrderButton);

confirmOrderButton.addEventListener("click", function () {

    console.log("Confirm button clicked!");

    const customerName = document.getElementById("customer-name").value.trim();

    const customerPhone = document.getElementById("customer-phone").value.trim();

    const customerAddress = document.getElementById("customer-address").value.trim();

    if (customerName === "" || customerPhone === "" || customerAddress === "") {

        alert("Please fill in all your details.");

    } else {

        const orderItems = Array.from(cartItemsDisplay.querySelectorAll("p"))

            .map(item => item.firstChild.textContent.trim())

            .join("\n");

        if (typeof emailjs === "undefined") {

    alert("Email service is currently unavailable. Please try again later.");

    return;

}
        emailjs.send("service_2b9pz11", "template_io1u6t7", {
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_address: customerAddress,
            order_items: orderItems,
            order_total: cartTotal.toFixed(2)
        })
        .then(function(response) {
            alert("Thank you, " + customerName + "! Your order has been sent.");
            console.log("Email sent:", response.status, response.text);
        }, function (error) {
            alert("Sorry, your order email could not be sent. Please try again.");
            console.error("EmailJs error:", error);
        });        

    } 

});     
