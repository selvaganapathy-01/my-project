let total = 0;

function addToCart(item, price) {
    let cartList = document.getElementById("cartList");

    let li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    cartList.appendChild(li);

    total += price;
    document.getElementById("total").textContent = total;
}