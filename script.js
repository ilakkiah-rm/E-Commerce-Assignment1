let cart = [];
let total = 0;
function openPopup(element){  

    const name = element.getAttribute("data-name");
    const price = element.getAttribute("data-price");
    const img = element.getAttribute("data-img");
    const qty = element.getAttribute("data-qty");

    document.getElementById("popup-name").innerText = name;
    document.getElementById("popup-price").innerText = price;
    document.getElementById("popup-img").src = img;

    document.getElementById("popup").style.display = "block";

}

function closePopup(){
    document.getElementById("popup").style.display = "none";
}

function addToCart(element){
    const name = document.getElementById("popup-name").innerText;
    const price = document.getElementById("popup-price").innerText;
    const qty = document.getElementById("popup-qty").value;
    const img = document.getElementById("popup-img").src;

    const item = {
        name: name,
        price: price,
        qty: parseInt(qty),
        img: img
    };

    const existingItem = cart.find(i => i.name === name);
    if (existingItem) {
        existingItem.qty += parseInt(qty);
    } else {
        cart.push(item);
    }


    console.log("cart : "+ JSON.stringify(cart));

    displayInCart();
    closePopup();
}

function displayInCart(){
    const cartContainer = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    let total = 0;
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty</p>";
        cartTotal.innerHTML = "<h3>Total: ₹0</h3>";
        return;
    }

    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("cart-item");

        const priceNumber = parseFloat(item.price);
        total += priceNumber * item.qty;

        itemDiv.innerHTML = `
            <div class="cart-img">
                <img src="${item.img}">
            </div>
            <div class="cart-details">
                <h4>${item.name}</h4>
                <p>Price: ${item.price}</p>
                <p>Qty: ${item.qty}</p>
                <button onclick="removeFromCart(this)">Remove</button>
            </div>
            <div class="cart-total">
                <p>Total: ${item.price * item.qty}</p>
            </div>
        `;
        cartContainer.appendChild(itemDiv);
        

    })

    cartTotal.innerHTML = `<h3>Total: ${total}</h3>`;   
}

function removeFromCart(element){
    const itemName = element.parentElement.querySelector("h4").innerText;
    cart = cart.filter(item => item.name !== itemName);
    displayInCart();
}


