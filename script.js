const products = [
  {
    "id": 1,
    "name": "Regular Rice",
    "category": "Rice",
    "unit": "4 kg",
    "price": 200,
    "image": "assets/regular_rice.png"
  },
  {
    "id": 2,
    "name": "Sona Masuri Rice",
    "category": "Rice",
    "unit": "1 kg",
    "price": 70,
    "image": "https://dalchinii.ch/cdn/shop/products/SonaMasuriRice1Kg.png?v=1751530990"
  },
  {
    "id": 3,
    "name": "Basmati Rice",
    "category": "Rice",
    "unit": "1 kg",
    "price": 95,
    "image": "assets/basmati_rice.png"
  },
  {
    "id": 4,
    "name": "Masoor Dal",
    "category": "Dal & Pulses",
    "unit": "1 kg",
    "price": 99,
    "image": "assets/masoor_dal.png"
  },
  {
    "id": 5,
    "name": "Moong Dal",
    "category": "Dal & Pulses",
    "unit": "1 kg",
    "price": 99,
    "image": "assets/moong_dal.png"
  },
  {
    "id": 6,
    "name": "Rahar / Arhar Dal",
    "category": "Dal & Pulses",
    "unit": "1 kg",
    "price": 99,
    "image": "https://image.cdn.shpy.in/340140/c869cc06-8317-4595-814a-488978eb5512-1751629062897.webp?format=webp"
  },
  {
    "id": 7,
    "name": "Thums Up",
    "category": "Cold Drinks",
    "unit": "200 ml",
    "price": 20,
    "image": "https://tiimg.tistatic.com/fp/1/007/758/thums-up-cold-drink-for-instant-refreshment-rich-taste-pack-of-200ml-290.jpg"
  },
  {
    "id": 8,
    "name": "Sprite",
    "category": "Cold Drinks",
    "unit": "200 ml",
    "price": 20,
    "image": "https://dukaan.b-cdn.net/700x700/webp/projecteagle/images/fd6c8244-6f9e-46f3-8263-3c46c77465fe.jpg"
  },
  {
    "id": 9,
    "name": "Coca-Cola",
    "category": "Cold Drinks",
    "unit": "200 ml",
    "price": 20,
    "image": "https://image.cdn.shpy.in/359659/CocaColaOriginalTaste-200ml-1716286198776.webp?format=webp&width=600"
  },
  {
    "id": 10,
    "name": "Fanta",
    "category": "Cold Drinks",
    "unit": "200 ml",
    "price": 20,
    "image": "https://www.spicevillage.eu/cdn/shop/products/fanta-juices-non-alcoholic-drinks-default-title-fanta-bottle-indian-200ml-25644636012698.jpg?v=1759731739"
  },
  {
    "id": 11,
    "name": "Lahori Zeera",
    "category": "Cold Drinks",
    "unit": "160 ml",
    "price": 10,
    "image": "https://www.bbassets.com/media/uploads/p/l/40259475_1-lahori-soft-drink-zeera-soda-refreshing-160-ml.jpg"
  },
  {
    "id": 12,
    "name": "Maaza",
    "category": "Packaged Drinks",
    "unit": "250 ml",
    "price": 20,
    "image": "https://www.bbassets.com/media/uploads/p/l/67991_1-maaza-mango-drink-250-ml.jpg"
  },
  {
    "id": 13,
    "name": "Frooti",
    "category": "Packaged Drinks",
    "unit": "200 ml",
    "price": 10,
    "image": "assets/frooti_200ml.png"
  },
  {
    "id": 14,
    "name": "Aashirvaad Mishti Doi",
    "category": "Dahi",
    "unit": "1 cup",
    "price": 20,
    "image": "assets/aashirvaad_mishti_doi.png"
  },
  {
    "id": 15,
    "name": "OSM Mishti Dahi",
    "category": "Dahi",
    "unit": "1 cup",
    "price": 12,
    "image": "assets/osm_mishti_dahi.png"
  },
  {
    "id": 16,
    "name": "Plain Dahi",
    "category": "Dahi",
    "unit": "1 cup",
    "price": 10,
    "image": "assets/amul_masti_dahi_plain.png"
  },
  {
    "id": 17,
    "name": "Sprite",
    "category": "Cold Drinks",
    "unit": "750 ml",
    "price": 40,
    "image": "assets/sprite_750ml.png"
  },
  {
    "id": 18,
    "name": "Thums Up",
    "category": "Cold Drinks",
    "unit": "750 ml",
    "price": 40,
    "image": "https://img.cdnx.in/392254/SKU-0028_1-1724695410160.webp?format=webp&width=600"
  },
  {
    "id": 19,
    "name": "Sprite",
    "category": "Cold Drinks",
    "unit": "2.25 L",
    "price": 100,
    "image": "https://www.bbassets.com/media/uploads/p/l/40222671_1-sprite-soft-drink-lime-flavoured-225-l.jpg"
  },
  {
    "id": 20,
    "name": "Thums Up",
    "category": "Cold Drinks",
    "unit": "2.25 L",
    "price": 100,
    "image": "https://www.bbassets.com/media/uploads/p/l/40222670_1-thums-up-soft-drink-225-l-bottle.jpg"
  },
  {
    "id": 21,
    "name": "Sudha Shakti Milk",
    "category": "Milk",
    "unit": "500 ml",
    "price": 31,
    "image": "assets/sudha_shakti_milk_500ml.png"
  },
  {
    "id": 22,
    "name": "Amul Moti Milk",
    "category": "Milk",
    "unit": "Small ₹10 pack",
    "price": 10,
    "image": "assets/amul_moti_small.png"
  },
  {
    "id": 23,
    "name": "Paneer",
    "category": "Dairy",
    "unit": "200 g",
    "price": 95,
    "image": "assets/amul_paneer_200g.png"
  },
  {
    "id": 24,
    "name": "Lay's Chips",
    "category": "Chips & Snacks",
    "unit": "₹5 pack",
    "price": 5,
    "image": "assets/lays_chips.png"
  },
  {
    "id": 25,
    "name": "Lay's Classic Salted Chips",
    "category": "Chips & Snacks",
    "unit": "₹10 pack",
    "price": 10,
    "image": "https://www.zipgro.in/cdn/shop/files/rn-image_picker_lib_temp_c93a41ae-6d0e-4bce-b8bc-dee2808528bd.png?v=1779262889&width=1445"
  },
  {
    "id": 26,
    "name": "Good Day",
    "category": "Biscuits",
    "unit": "₹10 pack",
    "price": 10,
    "image": "assets/good_day.png"
  },
  {
    "id": 27,
    "name": "Happy Happy",
    "category": "Biscuits",
    "unit": "₹5 pack",
    "price": 5,
    "image": "assets/happy_happy.png"
  },
  {
    "id": 28,
    "name": "Parle-G",
    "category": "Biscuits",
    "unit": "₹5 pack",
    "price": 5,
    "image": "assets/parle_g.png"
  },
  {
    "id": 29,
    "name": "Marie Gold",
    "category": "Biscuits",
    "unit": "₹10 pack",
    "price": 10,
    "image": "assets/marie_gold.png"
  },
  {
    "id": 30,
    "name": "50-50",
    "category": "Biscuits",
    "unit": "₹10 pack",
    "price": 10,
    "image": "assets/50_50.png"
  },
  {
    "id": 31,
    "name": "Bourbon",
    "category": "Biscuits",
    "unit": "₹10 pack",
    "price": 10,
    "image": "assets/bourbon.png"
  },
  {
    "id": 32,
    "name": "Everyday Biscuits",
    "category": "Biscuits",
    "unit": "₹5–₹50 range",
    "price": 50,
    "image": "assets/cookies.png"
  },
  {
    "id": 33,
    "name": "Parle Melody Toffee",
    "category": "Toffees & Chocolates",
    "unit": "1 piece",
    "price": 1,
    "image": "assets/melody_toffee.png"
  },
  {
    "id": 34,
    "name": "Fortune Kachi Ghani Mustard Oil",
    "category": "Cooking Oil",
    "unit": "500 ml",
    "price": 95,
    "image": "assets/fortune_mustard_half.png"
  },
  {
    "id": 35,
    "name": "Fortune Kachi Ghani Mustard Oil",
    "category": "Cooking Oil",
    "unit": "1 Litre",
    "price": 180,
    "image": "assets/fortune_mustard_full.png"
  },
  {
    "id": 36,
    "name": "Mahakosh Refined Soyabean Oil",
    "category": "Cooking Oil",
    "unit": "500 ml",
    "price": 75,
    "image": "assets/mahakosh_refined_half.png"
  },
  {
    "id": 37,
    "name": "Mahakosh Refined Soyabean Oil",
    "category": "Cooking Oil",
    "unit": "1 Litre",
    "price": 140,
    "image": "assets/mahakosh_refined_full.png"
  },
  {
    "id": 38,
    "name": "Potato",
    "category": "Fresh Vegetables",
    "unit": "1 kg",
    "price": 15,
    "image": "assets/potato.png"
  },
  {
    "id": 39,
    "name": "Onion",
    "category": "Fresh Vegetables",
    "unit": "1 kg",
    "price": 40,
    "image": "assets/onion.png"
  },
  {
    "id": 40,
    "name": "Sugar",
    "category": "Grocery Essentials",
    "unit": "1 kg",
    "price": 55,
    "image": "assets/sugar.png"
  }
];


let cart = JSON.parse(localStorage.getItem("maaJayantiCartV3") || "{}");

function renderProducts(){
  const q = document.getElementById("search").value.toLowerCase().trim();
  const cat = document.getElementById("categorySelect").value;
  const sort = document.getElementById("sortSelect").value;
  let list = products.filter(p => (!q || `${p.name} ${p.category} ${p.unit}`.toLowerCase().includes(q)) && (cat==="All" || p.category===cat));
  if(sort==="low") list.sort((a,b)=>(a.price ?? 999999)-(b.price ?? 999999));
  if(sort==="high") list.sort((a,b)=>(b.price ?? -1)-(a.price ?? -1));
  const grid = document.getElementById("productGrid");
  if(!list.length){grid.innerHTML=`<div class="no-results">No products found.<br>Try another search or category.</div>`;return;}
  grid.innerHTML=list.map(p=>`
    <article class="product">
      <div class="product-image"><span class="sample-badge">Available</span><img src="${p.image}" alt="${p.name} ${p.unit}" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('image-missing')"></div>
      <div class="product-body">
        <span class="product-category">${p.category.toUpperCase()}</span>
        <h3>${p.name}</h3>
        <span class="unit">${p.unit}</span>
        <div class="product-bottom"><div class="price">${p.price == null ? 'Ask store' : '₹'+p.price} <small>${p.price == null ? 'price to confirm' : 'store list'}</small></div><button class="add-btn" onclick="addToCart(${p.id})">+ Add</button></div>
      </div>
    </article>`).join("");
}
function filterCategory(cat){document.getElementById("categorySelect").value=cat;document.getElementById("search").value="";renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"});}
function focusSearch(){document.getElementById("search").focus();document.getElementById("search").scrollIntoView({behavior:"smooth",block:"center"});}
function toggleMobileMenu(){document.getElementById("mobileNav").classList.toggle("open");}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();updateCart();openCart();}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart();updateCart();}
function saveCart(){localStorage.setItem("maaJayantiCartV3",JSON.stringify(cart));}
function updateCart(){
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("bottomCart").textContent=count;
  const entries=Object.entries(cart),box=document.getElementById("cartItems");
  if(!entries.length){box.innerHTML=`<div class="empty"><div class="empty-icon">🛒</div>Your cart is empty.<br>Add groceries to get started.</div>`;document.getElementById("cartTotal").textContent="₹0";return;}
  let total=0, hasUnknown=false;
  box.innerHTML=entries.map(([id,qty])=>{
    const p=products.find(x=>x.id===Number(id));
    if(p.price == null) hasUnknown=true; else total+=p.price*qty;
    const subtotal=p.price == null ? "Ask store" : "₹"+(p.price*qty);
    return `<div class="cart-item"><div><h4>${p.name}</h4><small>${p.unit} • ${p.price == null ? 'price to confirm' : '₹'+p.price}</small><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><strong>${subtotal}</strong></div>`;
  }).join("");
  document.getElementById("cartTotal").textContent=hasUnknown ? "Confirm with store" : "₹"+total;
}
function openCart(){document.getElementById("cartOverlay").classList.add("open");updateCart();}
function closeCart(e){if(!e||e.target===document.getElementById("cartOverlay"))document.getElementById("cartOverlay").classList.remove("open");}
function prepareOrder(){
  const entries=Object.entries(cart);
  if(!entries.length){alert("Your cart is empty.");return;}
  let total=0, hasUnknown=false;
  const lines=entries.map(([id,qty])=>{
    const p=products.find(x=>x.id===Number(id));
    if(p.price == null){hasUnknown=true; return `${p.name} (${p.unit}) x ${qty} — price to confirm`;}
    total+=p.price*qty; return `${p.name} (${p.unit}) x ${qty} — ₹${p.price*qty}`;
  });
  const text=`Hello MAA JAYANTI STORE,\n\nI would like to order:\n${lines.join("\n")}\n\n${hasUnknown ? 'Estimated total excludes items whose prices need confirmation.' : 'Estimated total: ₹'+total}\n\nPlease confirm availability and final price.`;
  const url=`https://wa.me/917858803317?text=${encodeURIComponent(text)}`;
  window.open(url,"_blank","noopener");
}
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();


// Customer details + order confirmation — V12
(function(){
  function getCartEntries(){
    return Object.entries(cart || {}).filter(function(entry){
      return Number(entry[1]) > 0;
    });
  }

  function updateCheckoutSummary(){
    var count = 0;
    var total = 0;
    var unknown = false;

    getCartEntries().forEach(function(entry){
      var id = entry[0], qty = Number(entry[1]);
      var p = products.find(function(x){ return Number(x.id) === Number(id); });
      if(!p) return;

      count += qty;
      if(p.price == null){
        unknown = true;
      }else{
        total += Number(p.price) * qty;
      }
    });

    var countEl = document.getElementById('checkoutItemCount');
    var totalEl = document.getElementById('checkoutTotal');
    if(countEl) countEl.textContent = count;
    if(totalEl) totalEl.textContent = unknown
      ? 'Confirm with store'
      : '₹' + total.toLocaleString('en-IN');
  }

  window.openCheckout = function(){
    var entries = getCartEntries();

    if(!entries.length){
      alert('Your cart is empty. Please add an item first.');
      return;
    }

    var modal = document.getElementById('checkoutModal');
    var form = document.getElementById('checkoutForm');

    if(!modal || !form){
      alert('The order details form could not be loaded. Please reopen the page.');
      return;
    }

    updateCheckoutSummary();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');

    var first = form.elements.namedItem('name');
    if(first) setTimeout(function(){ first.focus(); }, 50);
  };

  window.closeCheckout = function(){
    var modal = document.getElementById('checkoutModal');
    if(!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
  };

  document.addEventListener('DOMContentLoaded', function(){
    var modal = document.getElementById('checkoutModal');
    var closeBtn = document.getElementById('closeCheckout');
    var form = document.getElementById('checkoutForm');
    var openBtn = document.getElementById('proceedToCheckout');

    if(openBtn) openBtn.addEventListener('click', window.openCheckout);
    if(closeBtn) closeBtn.addEventListener('click', window.closeCheckout);

    if(modal){
      modal.addEventListener('click', function(e){
        if(e.target === modal) window.closeCheckout();
      });
    }

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && modal && modal.classList.contains('open')){
        window.closeCheckout();
      }
    });

    if(!form) return;

    try{
      var saved = JSON.parse(localStorage.getItem('maaJayantiCustomerDetails') || 'null');
      if(saved){
        Object.entries(saved).forEach(function(entry){
          var field = form.elements.namedItem(entry[0]);
          if(field) field.value = entry[1];
        });
      }
    }catch(err){}

    form.addEventListener('submit', function(e){
      e.preventDefault();

      var d = Object.fromEntries(new FormData(form).entries());
      var phone = String(d.phone || '').replace(/\D/g,'');
      var pin = String(d.pin || '').replace(/\D/g,'');

      if(!/^[6-9]\d{9}$/.test(phone)){
        alert('Please enter a valid 10-digit Indian mobile number.');
        return;
      }

      if(!/^\d{6}$/.test(pin)){
        alert('Please enter a valid 6-digit PIN code.');
        return;
      }

      var entries = getCartEntries();
      if(!entries.length){
        alert('Your cart is empty. Please add an item first.');
        window.closeCheckout();
        return;
      }

      var total = 0;
      var unknown = false;

      var lines = entries.map(function(entry){
        var id = entry[0], qty = Number(entry[1]);
        var p = products.find(function(x){ return Number(x.id) === Number(id); });
        if(!p) return '';

        if(p.price == null){
          unknown = true;
          return p.name + ' (' + p.unit + ') x ' + qty + ' — price to confirm';
        }

        var subtotal = Number(p.price) * qty;
        total += subtotal;
        return p.name + ' (' + p.unit + ') x ' + qty + ' — ₹' + subtotal;
      }).filter(Boolean);

      var address = [
        d.house,
        d.area,
        d.city,
        'PIN ' + d.pin,
        d.landmark ? 'Landmark: ' + d.landmark : ''
      ].filter(Boolean).join(', ');

      var message =
        'Hello MAA JAYANTI STORE,\\n\\n' +
        'I would like to place an order.\\n\\n' +
        'CUSTOMER DETAILS\\n' +
        'Name: ' + d.name + '\\n' +
        'Mobile: ' + d.phone + '\\n' +
        'Address: ' + address + '\\n' +
        (d.note ? 'Order note: ' + d.note + '\\n' : '') +
        '\\nORDER ITEMS\\n' +
        lines.join('\\n') + '\\n\\n' +
        (unknown
          ? 'Estimated total excludes items whose prices need confirmation.'
          : 'Estimated total: ₹' + total.toLocaleString('en-IN')) +
        '\\n\\nPlease confirm availability, final price and delivery.';

      localStorage.setItem('maaJayantiCustomerDetails', JSON.stringify(d));

      window.open(
        'https://wa.me/917858803317?text=' + encodeURIComponent(message),
        '_blank',
        'noopener'
      );

      window.closeCheckout();
    });
  });
})();
