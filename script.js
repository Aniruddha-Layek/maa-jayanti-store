const products = [
  {id:1,name:"Basmati Rice",category:"Staples",unit:"1 kg",price:95,icon:"🍚"},
  {id:2,name:"Wheat Atta",category:"Staples",unit:"5 kg",price:240,icon:"🌾"},
  {id:3,name:"Toor Dal",category:"Pulses",unit:"1 kg",price:150,icon:"🫘"},
  {id:4,name:"Moong Dal",category:"Pulses",unit:"1 kg",price:130,icon:"🫘"},
  {id:5,name:"Refined Cooking Oil",category:"Oil & Spices",unit:"1 L",price:125,icon:"🫙"},
  {id:6,name:"Turmeric Powder",category:"Oil & Spices",unit:"200 g",price:55,icon:"🟡"},
  {id:7,name:"Tea Biscuits",category:"Snacks",unit:"200 g",price:35,icon:"🍪"},
  {id:8,name:"Namkeen",category:"Snacks",unit:"200 g",price:45,icon:"🥨"},
  {id:9,name:"Soft Drink",category:"Beverages",unit:"750 ml",price:45,icon:"🥤"},
  {id:10,name:"Packaged Water",category:"Beverages",unit:"1 L",price:20,icon:"💧"},
  {id:11,name:"Dishwash Bar",category:"Household",unit:"1 pc",price:25,icon:"🧽"},
  {id:12,name:"Washing Powder",category:"Household",unit:"1 kg",price:90,icon:"🧺"}
];

let cart = JSON.parse(localStorage.getItem("maaJayantiCart") || "{}");

function renderProducts(){
  const q = document.getElementById("search").value.toLowerCase().trim();
  const cat = document.getElementById("categorySelect").value;
  const list = products.filter(p => (!q || p.name.toLowerCase().includes(q)) && (cat === "All" || p.category === cat));
  const grid = document.getElementById("productGrid");
  grid.innerHTML = list.length ? list.map(p => `
    <article class="product">
      <div class="product-image">${p.icon}</div>
      <div class="product-info">
        <small>${p.category}</small>
        <h3>${p.name}</h3>
        <div class="price-row">
          <div><span class="price">₹${p.price}</span> <small>/ ${p.unit}</small></div>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </article>
  `).join("") : `<div class="empty" style="grid-column:1/-1"><div>🔎</div>No products found.</div>`;
}

function filterCategory(cat){
  document.getElementById("categorySelect").value = cat;
  document.getElementById("search").value = "";
  renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}

function addToCart(id){
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  updateCart();
}

function changeQty(id, delta){
  cart[id] = (cart[id] || 0) + delta;
  if(cart[id] <= 0) delete cart[id];
  saveCart();
  updateCart();
}

function saveCart(){
  localStorage.setItem("maaJayantiCart", JSON.stringify(cart));
}

function updateCart(){
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById("cartCount").textContent = count;
  const items = Object.entries(cart);
  const box = document.getElementById("cartItems");
  if(!items.length){
    box.innerHTML = `<div class="empty"><div>🛒</div>Your cart is empty.<br>Add some groceries to get started.</div>`;
    document.getElementById("cartTotal").textContent = "₹0";
    return;
  }
  let total = 0;
  box.innerHTML = items.map(([id,qty])=>{
    const p = products.find(x=>x.id===Number(id));
    const subtotal = p.price * qty;
    total += subtotal;
    return `<div class="cart-item">
      <div><h4>${p.icon} ${p.name}</h4><small>₹${p.price} / ${p.unit}</small></div>
      <div style="text-align:right"><strong>₹${subtotal}</strong><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div>
    </div>`;
  }).join("");
  document.getElementById("cartTotal").textContent = "₹" + total;
}

function openCart(){
  document.getElementById("cartOverlay").classList.add("open");
  updateCart();
}
function closeCart(e){
  if(!e || e.target === document.getElementById("cartOverlay")){
    document.getElementById("cartOverlay").classList.remove("open");
  }
}

function prepareOrder(){
  const items = Object.entries(cart);
  if(!items.length){ alert("Your cart is empty."); return; }
  let total = 0;
  const lines = items.map(([id,qty])=>{
    const p = products.find(x=>x.id===Number(id));
    total += p.price * qty;
    return `${p.name} x ${qty} = ₹${p.price*qty}`;
  });
  const text = `MAA JAYANTI STORE - ORDER REQUEST\n\n${lines.join("\n")}\n\nEstimated total: ₹${total}\n\nPlease confirm availability and final bill.`;
  navigator.clipboard?.writeText(text);
  const whatsappUrl = `https://wa.me/917858803317?text=${encodeURIComponent(text)}`;
  if(confirm("Your order is ready. Open WhatsApp to send it to MAA JAYANTI STORE?")){
    window.open(whatsappUrl, "_blank", "noopener");
  }
}

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
updateCart();
