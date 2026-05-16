function toggleSidebar() {

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");

  sidebar.classList.toggle("-translate-x-full");
  overlay.classList.toggle("hidden");
}


// LOCAL STORAGE


let products =
  JSON.parse(localStorage.getItem("products")) || [];


// GENERATORS


function generateBarcode() {

  return Math.floor(
    100000000 + Math.random() * 900000000
  ).toString();
}

function generateSKU() {

  return "SKU-" + Math.floor(
    1000 + Math.random() * 9000
  );
}


// MODAL

function openModal() {

  document.getElementById("productModal")
    .classList.remove("hidden");

  // AUTO SKU
  if (!document.getElementById("sku").value) {

    document.getElementById("sku").value =
      generateSKU();
  }

  // AUTO BARCODE
  if (!document.getElementById("barcode").value) {

    const barcodeValue = generateBarcode();

    document.getElementById("barcode").value =
      barcodeValue;

    generatePreviewBarcode(barcodeValue);
  }
}

function closeModal() {

  document.getElementById("productModal")
    .classList.add("hidden");
}


// BARCODE PREVIEW


function generatePreviewBarcode(barcode) {

  JsBarcode("#barcodePreview", barcode, {
    format: "CODE128",
    width: 2,
    height: 50,
    displayValue: true
  });
}


// SAVE PRODUCT


function saveProduct() {

  const sku =
    document.getElementById("sku").value;

  const productName =
    document.getElementById("productName").value;

  const category =
    document.getElementById("category").value;

  const barcode =
    document.getElementById("barcode").value;

  const stock =
    document.getElementById("stock").value;

  const unit =
    document.getElementById("unit").value;

  const price =
    document.getElementById("price").value;

  const mfgDate =
    document.getElementById("mfgDate").value;

  const expDate =
    document.getElementById("expDate").value;

  
  // VALIDATION
  

  if (
    productName === "" ||
    category === "" ||
    stock === "" ||
    unit === "" ||
    price === "" ||
    mfgDate === "" ||
    expDate === ""
  ) {

    alert("Please fill all fields");
    return;
  }

  const todayDate =
    new Date().toISOString().split("T")[0];

  if (mfgDate > todayDate) {

    alert("Manufacturing date cannot be future date");
    return;
  }

  if (expDate <= mfgDate) {

    alert("Expiry date must be greater than manufacturing date");
    return;
  }

  
  // STOCK STATUS
  

  const status = stock < 10
    ? `
      <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
        Low Stock
      </span>
    `
    : `
      <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
        In Stock
      </span>
    `;

  
  // EXPIRY STATUS
  

  const today = new Date();

  const expiry = new Date(expDate);

  const diffDays =
    Math.ceil(
      (expiry - today) /
      (1000 * 60 * 60 * 24)
    );

  let expiryStatus = "";

  if (diffDays < 0) {

    expiryStatus = `
      <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
        Expired
      </span>
    `;

  } else if (diffDays <= 7) {

    expiryStatus = `
      <span class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
        Expiring Soon
      </span>
    `;

  } else {

    expiryStatus = `
      <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
        Fresh
      </span>
    `;
  }

  
  // PRODUCT OBJECT
  

  const product = {
    sku,
    productName,
    category,
    barcode,
    stock,
    unit,
    price,
    status,
    mfgDate,
    expDate,
    expiryStatus
  };

  
  // SAVE
  

  products.push(product);

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );

  
  // RE-RENDER
  

  renderProducts();

  
  // CLEAR FORM
  

  clearForm();

  closeModal();
}


// RENDER PRODUCTS


function renderProducts() {

  const table =
    document.getElementById("productTable");

  table.innerHTML = "";

  products.forEach((product) => {

    const row = `
      <tr class="border-b hover:bg-gray-50">

        <td class="p-4">${product.sku}</td>

        <td class="p-4">${product.productName}</td>

        <td class="p-4">${product.category}</td>

        <td class="p-4">
          <svg id="barcode-${product.sku}"></svg>
        </td>

        <td class="p-4">
          ${product.stock} ${product.unit}
        </td>

        <td class="p-4">
          ₹${product.price}
        </td>

        <td class="p-4">
          ${product.status}
        </td>

        <td class="p-4">
          ${product.mfgDate}
        </td>

        <td class="p-4">
          ${product.expDate}
        </td>

        <td class="p-4">
          ${product.expiryStatus}
        </td>

        <td class="p-4 space-x-2">

          <button
            onclick="editProduct('${product.sku}')"
            class="bg-blue-500 text-white px-3 py-1 rounded">
            Edit
          </button>

          <button
            onclick="deleteProduct('${product.sku}')"
            class="bg-red-500 text-white px-3 py-1 rounded">
            Delete
          </button>

        </td>

      </tr>
    `;

    table.innerHTML += row;

    // BARCODE
    JsBarcode(
      `#barcode-${product.sku}`,
      product.barcode,
      {
        format: "CODE128",
        width: 1.5,
        height: 40,
        displayValue: false
      }
    );
  });
}


// DELETE


function deleteProduct(sku) {

  products = products.filter(
    (product) => product.sku !== sku
  );

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );

  renderProducts();
}


// EDIT


function editProduct(sku) {

  const product =
    products.find(
      (item) => item.sku === sku
    );

  // FILL FORM
  document.getElementById("sku").value =
    product.sku;

  document.getElementById("productName").value =
    product.productName;

  document.getElementById("category").value =
    product.category;

  document.getElementById("barcode").value =
    product.barcode;

  document.getElementById("stock").value =
    product.stock;

  document.getElementById("unit").value =
    product.unit;

  document.getElementById("price").value =
    product.price;

  document.getElementById("mfgDate").value =
    product.mfgDate;

  document.getElementById("expDate").value =
    product.expDate;

  // BARCODE PREVIEW
  generatePreviewBarcode(product.barcode);

  // REMOVE OLD PRODUCT
  products = products.filter(
    (item) => item.sku !== sku
  );

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );

  renderProducts();

  // OPEN MODAL
  openModal();
}

// =======================
// CLEAR FORM
// =======================

function clearForm() {

  document.getElementById("sku").value = "";

  document.getElementById("productName").value = "";

  document.getElementById("category").value = "";

  document.getElementById("barcode").value = "";

  document.getElementById("stock").value = "";

  document.getElementById("unit").value = "";

  document.getElementById("price").value = "";

  document.getElementById("mfgDate").value = "";

  document.getElementById("expDate").value = "";

  document.getElementById("barcodePreview")
    .innerHTML = "";
}

// =======================
// INITIAL LOAD
// =======================

renderProducts();

function filterProducts() {

  // GET SEARCH VALUE
  const searchValue =
    document.getElementById("searchInput")
      .value.toLowerCase();

  // GET ALL TABLE ROWS
  const rows =
    document.querySelectorAll("#productTable tr");

  rows.forEach((row) => {

    // ROW TEXT
    const rowText =
      row.innerText.toLowerCase();

    // MATCH
    if (rowText.includes(searchValue)) {

      row.style.display = "";

    } else {

      row.style.display = "none";
    }
  });
}

function exportToExcel() {

  // TABLE ELEMENT
  const table =
    document.querySelector("table");

  // CONVERT TABLE
  const workbook =
    XLSX.utils.table_to_book(table, {
      sheet: "Inventory"
    });

  // DOWNLOAD FILE
  XLSX.writeFile(
    workbook,
    "FreshCart_Inventory.xlsx"
  );
}

