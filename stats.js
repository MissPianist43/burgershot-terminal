// stats.js
window.addEventListener('load', () => {
  const ordersKey = (window.BurgerShot && window.BurgerShot.ordersKey) || 'bs_orders_v1';

  function loadOrders(){
    const raw = localStorage.getItem(ordersKey);
    try{return raw ? JSON.parse(raw) : [];}catch(e){return [];}
  }

  // Build labels for last 12 months
  function last12Months(){
    const arr = [];
    const now = new Date();
    for(let i=11;i>=0;i--){
      const d = new Date(now.getFullYear(), now.getMonth()-i, 1);
      arr.push({label: d.toLocaleString('default',{month:'short', year:'numeric'}), year:d.getFullYear(), month:d.getMonth()});
    }
    return arr;
  }

  const months = last12Months();
  const monthTotals = months.map(m=>{
    return loadOrders().reduce((sum,o)=>{
      const d = new Date(o.ts);
      if(d.getFullYear()===m.year && d.getMonth()===m.month) return sum + o.total;
      return sum;
    },0);
  });

  // monthly line/bar
  const ctx = document.getElementById('monthlyChart').getContext('2d');
  new Chart(ctx, {
    type:'bar',
    data:{
      labels: months.map(m=>m.label),
      datasets:[{
        label:'Sales ($)',
        data: monthTotals,
        backgroundColor:'rgba(255,190,75,0.85)'
      }]
    },
    options:{scales:{y:{beginAtZero:true}}}
  });

    options:{scales:{y:{beginAtZero:true}}}
  });

  // side nav toggle (same code used across pages)
  const sideNav = document.getElementById('sideNav');
  const navToggle = document.getElementById('navToggle');
  navToggle && navToggle.addEventListener('click', ()=> sideNav.classList.toggle('expanded'));




;

