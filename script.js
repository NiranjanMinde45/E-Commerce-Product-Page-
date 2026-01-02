let stock = 10;

function changeImage(src) {
    document.getElementById("mainImage").src = src;
}

function increaseQty() {
    const qty = document.getElementById("quantity");
    if (parseInt(qty.value) < stock) {
        qty.value++;
        updateTotal();
    }
}

function decreaseQty() {
    const qty = document.getElementById("quantity");
    if (qty.value > 1) {
        qty.value--;
        updateTotal();
    }
}

function updateTotal() {
    const price = parseInt(document.getElementById("price").innerText);
    const qty = parseInt(document.getElementById("quantity").value);
    document.getElementById("total").innerText = price * qty;
}

function addToCart() {
    const qty = parseInt(document.getElementById("quantity").value);
    const msg = document.getElementById("message");

    if (qty > stock) {
        msg.style.color = "red";
        msg.innerText = "Not enough stock!";
        return;
    }

    stock -= qty;
    document.getElementById("stockText").innerText =
        stock > 0 ? `Only ${stock} items left!` : "Out of stock";

    msg.style.color = "green";
    msg.innerText = "✔ Added to cart successfully!";
}

function setDeliveryDate() {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    document.getElementById("deliveryText").innerHTML =
        `🚚 Delivery by <strong>${d.toDateString()}</strong>`;
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

setDeliveryDate();