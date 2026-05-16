/* =========================
   SIDEBAR
========================= */

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("-translate-x-full");
  document.getElementById("overlay").classList.toggle("hidden");
}

/* =========================
   MODAL
========================= */

function openModal(){
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal(){
  document.getElementById("modal").classList.add("hidden");
}

function openForm(){
  document.getElementById("formModal").classList.remove("hidden");
}

function closeForm(){

  const modal = document.getElementById("formModal");
  if(modal){
    modal.classList.add("hidden");
  }

  editIndex = -1;

  document.getElementById("customer").value = "";
  document.getElementById("product").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("unit").value = "pcs";
  document.getElementById("total").value = "";
  document.getElementById("status").value = "Pending";
}

/* =========================
   ORDERS INIT
========================= */

let orders = JSON.parse(localStorage.getItem("orders")) || [];

if(orders.length === 0){
  orders = [
    {id:"ORD001", customer:"Ranjani", product:"Rice", qty:2, unit:"kg", total:1200, date:"2026-05-10", status:"Delivered"},
    {id:"ORD002", customer:"Arun", product:"Sugar", qty:1, unit:"kg", total:800, date:"2026-05-11", status:"Pending"},
    {id:"ORD003", customer:"Kumar", product:"Milk", qty:3, unit:"ltr", total:1500, date:"2026-05-12", status:"Processing"}
  ];
  localStorage.setItem("orders", JSON.stringify(orders));
}

function saveData(){
  localStorage.setItem("orders", JSON.stringify(orders));
}

/* =========================
   EDIT STATE
========================= */

let editIndex = -1;

/* =========================
   ADD / EDIT ORDER
========================= */

function addOrder(){

  let customer = document.getElementById("customer").value;
  let product = document.getElementById("product").value;
  let qty = document.getElementById("qty").value;
  let unit = document.getElementById("unit").value;
  let total = document.getElementById("total").value;
  let status = document.getElementById("status").value;

  if(!customer || !product || !qty || !total){
    alert("Fill all fields");
    return;
  }

  /* EDIT MODE */
  if(editIndex !== -1){

    orders[editIndex].customer = customer;
    orders[editIndex].product = product;
    orders[editIndex].qty = Number(qty);
    orders[editIndex].unit = unit;
    orders[editIndex].total = Number(total);
    orders[editIndex].status = status;

    editIndex = -1;
  }

  /* ADD MODE */
  else{

    let newOrder = {
      id: "ORD" + Date.now(),
      customer,
      product,
      qty: Number(qty),
      unit,
      total: Number(total),
      date: new Date().toISOString().split("T")[0],
      status
    };

    orders.push(newOrder);
  }

  saveData();
  closeForm();
  renderTable();
}

/* =========================
   EDIT ORDER
========================= */

function editOrder(id){

  editIndex = orders.findIndex(o => o.id === id);

  if(editIndex === -1){
    alert("Order not found!");
    return;
  }

  let o = orders[editIndex];

  document.getElementById("customer").value = o.customer;
  document.getElementById("product").value = o.product;
  document.getElementById("qty").value = o.qty;
  document.getElementById("unit").value = o.unit;
  document.getElementById("total").value = o.total;
  document.getElementById("status").value = o.status;

  openForm();
}

/* =========================
   DELETE ORDER
========================= */

function deleteOrder(id){
  orders = orders.filter(o => o.id !== id);
  saveData();
  renderTable();
}

/* =========================
   VIEW ORDER
========================= */

function viewOrder(id){

  let o = orders.find(x => x.id === id);
  if(!o) return;

  document.getElementById("modalContent").innerHTML = `
    <p><b>Order ID:</b> ${o.id}</p>
    <p><b>Customer:</b> ${o.customer}</p>
    <p><b>Product:</b> ${o.product}</p>
    <p><b>Qty:</b> ${o.qty} ${o.unit}</p>
    <p><b>Total:</b> ₹${o.total}</p>
    <p><b>Status:</b> ${o.status}</p>
    <p><b>Date:</b> ${o.date}</p>
  `;

  document.getElementById("modal").classList.remove("hidden");
}

/* =========================
   TABLE RENDER
========================= */

function renderTable(){

  let search = document.getElementById("searchInput")?.value.toLowerCase() || "";
  let filter = document.getElementById("filterStatus")?.value || "All";

  let filtered = orders.filter(o => {
    return (
      o.id.toLowerCase().includes(search) ||
      o.customer.toLowerCase().includes(search)
    ) && (filter === "All" || o.status === filter);
  });

  if(filtered.length === 0){
    document.getElementById("ordersTable").innerHTML = `
      <tr>
        <td colspan="8" class="text-center p-4 text-gray-500">
          No orders found
        </td>
      </tr>
    `;
    return;
  }

  let html = "";

  filtered.forEach(o => {
    html += `
      <tr class="border-b hover:bg-gray-50">
        <td class="p-3">${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.product}</td>
        <td>${o.qty} ${o.unit}</td>
        <td>₹${o.total}</td>
        <td>${o.date}</td>
        <td>${badge(o.status)}</td>
        <td>
          <button onclick="viewOrder('${o.id}')" class="text-blue-600">View</button>
          <button onclick="editOrder('${o.id}')" class="text-yellow-600 ml-2">Edit</button>
          <button onclick="deleteOrder('${o.id}')" class="text-red-600 ml-2">Delete</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("ordersTable").innerHTML = html;

  updateCards();
}

/* =========================
   DASHBOARD CARDS
========================= */

function updateCards(){

  document.getElementById("totalOrders").innerText = orders.length;

  document.getElementById("pendingOrders").innerText =
    orders.filter(o => o.status === "Pending").length;

  document.getElementById("deliveredOrders").innerText =
    orders.filter(o => o.status === "Delivered").length;

  let revenue = orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + Number(o.total), 0);

  document.getElementById("revenue").innerText = "₹" + revenue;
}

/* =========================
   BADGE
========================= */

function badge(status){

  let base = "px-2 py-1 text-xs rounded";

  switch(status){
    case "Delivered":
      return `<span class="${base} bg-green-100 text-green-700">Delivered</span>`;
    case "Pending":
      return `<span class="${base} bg-yellow-100 text-yellow-700">Pending</span>`;
    case "Processing":
      return `<span class="${base} bg-blue-100 text-blue-700">Processing</span>`;
    case "Cancelled":
      return `<span class="${base} bg-red-100 text-red-700">Cancelled</span>`;
    default:
      return `<span class="${base} bg-gray-100 text-gray-700">${status}</span>`;
  }
}

/* INIT */
renderTable();

function exportExcel(){

  let data = orders.map(o => ({
    "Order ID": o.id,
    "Customer": o.customer,
    "Product": o.product,
    "Quantity": o.qty + " " + o.unit,
    "Total": o.total,
    "Date": o.date,
    "Status": o.status
  }));

  let ws = XLSX.utils.json_to_sheet(data);
  let wb = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(wb, ws, "Orders");

  XLSX.writeFile(wb, "orders.xlsx");
}

function exportPDF(){

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let tableData = orders.map(o => [
    o.id,
    o.customer,
    o.product,
    o.qty + " " + o.unit,
    "₹" + o.total,
    o.date,
    o.status
  ]);

  doc.text("Orders Report", 14, 10);

  doc.autoTable({
    head: [["ID","Customer","Product","Qty","Total","Date","Status"]],
    body: tableData,
    startY: 20
  });

  doc.save("orders.pdf");
}