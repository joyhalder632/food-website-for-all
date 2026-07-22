// ===== Cart =====
let cart = [];
let total = 0;

// Add Item
function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    total += price;

    alert(name + " Cart-এ যোগ হয়েছে!");

    updateCart();
}

// Update Cart
function updateCart() {

    const cartList = document.getElementById("cart-list");
    const totalPrice = document.getElementById("total-price");

    if (!cartList || !totalPrice) return;

    cartList.innerHTML = "";

    cart.forEach((item, index) => {

        let li = document.createElement("li");

        li.innerHTML =
        `${index + 1}. ${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">❌</button>`;

        cartList.appendChild(li);

    });

    totalPrice.innerHTML = total;

}

// Remove Item
function removeItem(index){

    total -= cart[index].price;

    cart.splice(index,1);

    updateCart();

}

// WhatsApp Order
function orderWhatsApp(){

    if(cart.length==0){
        alert("আপনার Cart খালি!");
        return;
    }

    let message="🍔 নতুন অর্ডার\n\n";

    cart.forEach((item,index)=>{

        message +=
        `${index+1}. ${item.name} - ₹${item.price}\n`;

    });

    message += `\nমোট বিল : ₹${total}`;

    // নিজের নম্বর দাও (Country Code সহ)
    let number="916296625169";

    let url=
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    window.open(url,"_blank");

}

// Search Menu
function searchFood(){

    let input=document.getElementById("search").value.toLowerCase();

    let cards=document.querySelectorAll(".card");

    cards.forEach(card=>{

        let title=card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(input)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

}

// Dark Mode
function darkMode(){

    document.body.classList.toggle("dark");

}