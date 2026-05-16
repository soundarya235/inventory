function toggleSidebar() {

  const sidebar =
    document.getElementById("sidebar");

  const overlay =
    document.getElementById("overlay");

  sidebar.classList.toggle("-translate-x-full");

  overlay.classList.toggle("hidden");
}


/* =========================
   GET PRODUCTS
========================= */

const products =
  JSON.parse(localStorage.getItem("products")) || [];


/* =========================
   DASHBOARD CARDS
========================= */

// TOTAL PRODUCTS
document.getElementById("totalProducts")
  .innerText = products.length;


// LOW STOCK
const lowStock =
  products.filter(product =>
    Number(product.stock) < 10
  ).length;

document.getElementById("lowStock")
  .innerText = lowStock;


// EXPIRED PRODUCTS
const expired =
  products.filter(product => {

    const today = new Date();

    const expDate =
      new Date(product.expDate);

    return expDate < today;

  }).length;

document.getElementById("expiredProducts")
  .innerText = expired;


// INVENTORY VALUE
let totalValue = 0;

products.forEach(product => {

  totalValue +=
    Number(product.stock) *
    Number(product.price);

});

document.getElementById("inventoryValue")
  .innerText = `₹${totalValue}`;


/* =========================
   PIE CHART
========================= */

const categoryData = {};

products.forEach(product => {

  if (categoryData[product.category]) {

    categoryData[product.category]++;

  } else {

    categoryData[product.category] = 1;
  }
});


new Chart(
  document.getElementById("categoryChart"),
  {
    type: "pie",

    data: {

      labels:
        Object.keys(categoryData),

      datasets: [{
        label: "Categories",

        data:
          Object.values(categoryData),

        backgroundColor: [
          "#22c55e",
          "#3b82f6",
          "#f59e0b",
          "#ef4444",
          "#8b5cf6"
        ]
      }]
    }
  }
);


/* =========================
   BAR CHART
========================= */

new Chart(
  document.getElementById("stockChart"),
  {
    type: "bar",

    data: {

      labels:
        products.map(product =>
          product.productName
        ),

      datasets: [{

        label: "Stock",

        data:
          products.map(product =>
            product.stock
          ),

        backgroundColor: "#22c55e"
      }]
    },

    options: {

      responsive: true,

      scales: {

        y: {
          beginAtZero: true
        }
      }
    }
  }
);
/* =========================
   LOW STOCK ALERTS
========================= */

const lowStockProducts =
  products.filter(product =>
    Number(product.stock) < 10
  );

const lowStockContainer =
  document.getElementById("lowStockContainer");

if (lowStockProducts.length === 0) {

  lowStockContainer.innerHTML = `

    <div class="text-green-600 font-medium">
      ✅ No low stock products
    </div>

  `;

} else {

  lowStockProducts.forEach(product => {

    lowStockContainer.innerHTML += `

      <div class="flex items-center justify-between border rounded-xl p-4">

        <div>

          <h3 class="font-semibold text-gray-700">
            ${product.productName}
          </h3>

          <p class="text-sm text-gray-500">
            ${product.category}
          </p>

        </div>

        <div class="text-red-500 font-bold">

          ${product.stock} ${product.unit} left

        </div>

      </div>

    `;
  });
}