function loadReports(){

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let products = JSON.parse(localStorage.getItem("products")) || [];

  // =========================
  // SUMMARY CARDS
  // =========================

  document.getElementById("totalOrders").innerText = orders.length;

  let revenue = orders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + Number(o.total), 0);

  document.getElementById("totalRevenue").innerText = "₹" + revenue;

  document.getElementById("pendingOrders").innerText =
    orders.filter(o => o.status === "Pending").length;

  document.getElementById("deliveredOrders").innerText =
    orders.filter(o => o.status === "Delivered").length;

  // =========================
  // RECENT ORDERS TABLE
  // =========================

  let orderHTML = "";

  orders.slice(-7).reverse().forEach(o=>{
    orderHTML += `
      <tr class="border-b">
        <td class="p-2">${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.product}</td>
        <td>${o.qty} ${o.unit}</td>
        <td>₹${o.total}</td>
        <td>${o.status}</td>
      </tr>
    `;
  });

  document.getElementById("ordersTable").innerHTML = orderHTML;

  // =========================
  // LOW STOCK PRODUCTS
  // =========================

  let stockHTML = "";

  let lowStock = products.filter(p => Number(p.stock) <= 10);

  if(lowStock.length === 0){
    stockHTML = `
      <tr>
        <td colspan="4" class="text-center p-3 text-gray-500">
          No low stock products
        </td>
      </tr>
    `;
  } else {

    lowStock.forEach(p=>{
      stockHTML += `
  <tr class="border-b text-red-500">

    <td class="p-3">${p.sku}</td>
    <td class="p-3">${p.productName}</td>
    <td class="p-3">${p.stock}</td>
    <td class="p-3">₹${p.price}</td>

  </tr>
`;
    });
  }

  document.getElementById("stockTable").innerHTML = stockHTML;
}

loadReports();
function exportExcel(){

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let products = JSON.parse(localStorage.getItem("products")) || [];

  let ws1 = XLSX.utils.json_to_sheet(orders.map(o => ({
    "Order ID": o.id,
    "Customer": o.customer,
    "Product": o.product,
    "Qty": o.qty,
    "Total": o.total,
    "Status": o.status,
    "Date": o.date
  })));

  let ws2 = XLSX.utils.json_to_sheet(products.map(p => ({
    "SKU": p.sku,
    "Product": p.productName,
    "Category": p.category,
    "Stock": p.stock,
    "Price": p.price
  })));

  let wb = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(wb, ws1, "Orders");
  XLSX.utils.book_append_sheet(wb, ws2, "Products");

  XLSX.writeFile(wb, "Inventory_Report.xlsx");
}

function exportPDF(){

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let products = JSON.parse(localStorage.getItem("products")) || [];

  // TITLE
  doc.setFontSize(16);
  doc.text("Inventory Report", 14, 15);

  // =====================
  // ORDERS TABLE
  // =====================

  doc.setFontSize(12);
  doc.text("Orders Report", 14, 25);

  let orderData = orders.map(o => [
    o.id,
    o.customer,
    o.product,
    o.qty,
    "₹" + o.total,
    o.status,
    o.date
  ]);

  doc.autoTable({
    startY: 30,
    head: [["ID","Customer","Product","Qty","Total","Status","Date"]],
    body: orderData
  });

  // =====================
  // PRODUCTS TABLE
  // =====================

  doc.addPage();
  doc.text("Products Report", 14, 15);

  let productData = products.map(p => [
    p.sku,
    p.productName,
    p.category,
    p.stock,
    "₹" + p.price
  ]);

  doc.autoTable({
    startY: 25,
    head: [["SKU","Product","Category","Stock","Price"]],
    body: productData
  });

  doc.save("Inventory_Report.pdf");
}