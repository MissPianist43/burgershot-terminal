// Main POS script: menu loading, order handling, storage
window.addEventListener('load', () => {

  // ---------- DATA ----------
  const menu = {
    meals: [
      { name: "Nug Life", price: 250, img: "images/Nuglife.png" },
      { name: "Plain Jane", price: 200, img: "images/Plainjane.png" },
      { name: "The Meltdown", price: 250, img: "images/meltdown.png" },
      { name: "The Porker", price: 350, img: "images/porker.png" },
      { name: "The Breakfast Brawler", price: 450, img: "images/breakfast.png" },
      { name: "Garden Gobbler", price: 200, img: "images/garden.png" },
      { name: "Adult Toy Combo", price: 1500, img: "images/kindereggmeal.png" }
    ],
    entrees: [
      { name: "Chicken Nuggets", price: 60, img: "images/nuggets.png" },
      { name: "Hamburger", price: 60, img: "images/burger.png" },
      { name: "Cheeseburger", price: 100, img: "images/cheeseburger.png" },
      { name: "Bacon Cheeseburger", price: 120, img: "images/baconburger.png" },
      { name: "Bacon n' Egg Cheeseburger", price: 140, img: "images/bec2.png" },
      { name: "Veggie Burger", price: 60, img: "images/veggie.png" },
      { name: "Fries", price: 60, img: "images/fries.png" },
      { name: "Adult Toy", price: 1000, img: "images/kinderegg.png" }
    ],
    drinks: [
      { name: "Water", price: 50, img: "images/waters.png" },
      { name: "Koka", price: 50, img: "images/coke.png" },
      { name: "Frezzi", price: 50, img: "images/pepsi.png" },
      { name: "Sprunk", price: 50, img: "images/sprunk.png" },
      { name: "Tanga", price: 50, img: "images/tanga.png" },
      { name: "Green Apple", price: 50, img: "images/greenapple.png" }
    ],
    shakes: [
      { name: "Vanilla Shake", price: 100, img: "images/vanillamilkshake.png" },
      { name: "Chocolate Shake", price: 100, img: "images/chocolatemilkshake.png" },
      { name: "Advocado Shake", price: 100, img: "images/advocadomilkshake.png" },
      { name: "Banana Shake", price: 100, img: "images/bananamilkshake.png" }
    ],
    icecream: [
      { name: "Vanilla Cone", price: 100, img: "images/vanilla.png" },
      { name: "Chocolate Cone", price: 100, img: "images/chocolate.png" },
      { name: "Apple Cone", price: 100, img: "images/apple.png" },
      { name: "Banana Cone", price: 100, img: "images/banana.png" },
      { name: "Lemon Cone", price: 100, img: "images/lemon.png" },
      { name: "Mango Cone", price: 100, img: "images/mango.png" },
      { name: "Pomegranate Cone", price: 100, img: "images/pomegranate.png" },
      { name: "Watermelon Cone", price: 100, img: "images/watermelon.png" }
    ]
  };

  // ---------- DOM refs ----------
  const categories = ['meals','entrees','drinks','shakes','icecream'];
  const ordersKey = 'bs_orders_v1'; 
  const employeesKey = 'bs_employees_v1';
  const sideNav = document.getElementById('sideNav');
  const navToggle = document.getElementById('navToggle');

  // ---------- NAV TOGGLE ----------
  navToggle.addEventListener('click', () => {
    sideNav.classList.toggle('expanded');
  });

  // ---------- RENDER MENU ----------
  function renderMenu(){
    categories.forEach(cat=>{
      const node = document.getElementById(cat);
      if(!node) return;
      node.innerHTML = '';
      menu[cat].forEach(item=>{
        const btn = document.createElement('button');
        btn.className = 'menu-item';
        btn.innerHTML = `<img src="${item.img}" class="item-img" alt="${item.name}" />
                         <div style="font-weight:600">${item.name}</div>
                         <div style="opacity:.85">$${item.price.toFixed(2)}</div>`;
        btn.addEventListener('click', ()=> addToOrder(item));
        node.appendChild(btn);
      });
    });
  }
  renderMenu();

  // ---------- ORDER HANDLING ----------
  let currentOrder = [];
  let subtotal = 0;

  function loadOrders(){
    const raw = localStorage.getItem(ordersKey);
    try { return raw ? JSON.parse(raw) : []; }
    catch { return []; }
  }

  function updateOrderUI(){
    const list = document.getElementById('order-list');
    list.innerHTML = '';
    currentOrder.forEach(it=>{
      const li = document.createElement('li');
      li.innerHTML = `<span>${it.name}</span><span>$${it.price.toFixed(2)}</span>`;
      list.appendChild(li);
    });
    document.getElementById('total').textContent = subtotal.toFixed(2);
  }

  function addToOrder(item){
    currentOrder.push(item);
    subtotal += item.price;
    updateOrderUI();
  }

  document.getElementById('clear').addEventListener('click', ()=>{
    currentOrder = [];
    subtotal = 0;
    updateOrderUI();
  });

  document.getElementById('complete').addEventListener('click', ()=>{
    if(currentOrder.length === 0) { alert('No items in order'); return; }

    const orderObj = { 
      items: currentOrder, 
      total: subtotal, 
      ts: new Date().toISOString() 
    };

    const history = loadOrders();
    history.push(orderObj);
    localStorage.setItem(ordersKey, JSON.stringify(history));

    currentOrder = [];
    subtotal = 0;
    updateOrderUI();

    alert('Order saved — total $' + orderObj.total.toFixed(2));
  });

  // make keys available to stats & employee pages
  window.BurgerShot = { ordersKey, employeesKey };

});
