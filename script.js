// 🔥 check if JS is running
console.log("JS WORKING");

// load cart
function loadCart() {
  fetch("http://localhost:3000/items")
    .then(res => res.json())
    .then(data => {
      console.log("DATA:", data);

      let cartHTML = "";
      let total = 0;

      data.forEach(item => {
        cartHTML += `
          <p>
            ${item.name} - ₹${item.price}
            <button onclick="removeItem(${item.id})">❌</button>
          </p>
        `;
        total += item.price;
      });

      document.getElementById("cartItems").innerHTML = cartHTML;
      document.getElementById("total").innerText = "Total: ₹" + total;
    });
}

// add item
function addToCart() {
  fetch("http://localhost:3000/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: "Pizza",
      price: 200
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Added!");
    loadCart();
  });
}

// 🔥 NEW FUNCTION (REMOVE ITEM)
function removeItem(id) {
  fetch(`http://localhost:3000/items/${id}`, {
    method: "DELETE"
  })
  .then(() => {
    loadCart(); // refresh cart
  });
}

// 🔥 IMPORTANT: run this
loadCart();