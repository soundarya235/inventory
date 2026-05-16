let suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];
let editIndex = null;

/* Load Table */
function loadSuppliers() {
  let table = document.getElementById("supplierTable");
  table.innerHTML = "";

  suppliers.forEach((s, index) => {
    table.innerHTML += `
      <tr class="border-t">
        <td class="p-2">${s.name}</td>
        <td class="p-2">${s.phone}</td>
        <td class="p-2">${s.email}</td>
        <td class="p-2">
          <button onclick="editSupplier(${index})" class="bg-yellow-500 px-2 py-1 text-white rounded">Edit</button>
          <button onclick="deleteSupplier(${index})" class="bg-red-500 px-2 py-1 text-white rounded">Delete</button>
        </td>
      </tr>
    `;
  });

  localStorage.setItem("suppliers", JSON.stringify(suppliers));
}

/* Open Form */
function openForm() {
  document.getElementById("formModal").classList.remove("hidden");
  clearForm();
}

/* Close Form */
function closeForm() {
  document.getElementById("formModal").classList.add("hidden");
}

/* Clear */
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
  editIndex = null;
}

/* Save */
function saveSupplier() {
  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let email = document.getElementById("email").value.trim();

  let errorMsg = document.getElementById("errorMsg");

  // clear previous error
  errorMsg.innerText = "";

  //  validation
  if (name === "" || phone === "" || email === "") {
    errorMsg.innerText = "All fields are required!";
    return;
  }

  if (phone.length < 10) {
    errorMsg.innerText = "Enter valid phone number!";
    return;
  }

  let data = { name, phone, email };

  if (editIndex === null) {
    suppliers.push(data);
  } else {
    suppliers[editIndex] = data;
  }

  localStorage.setItem("suppliers", JSON.stringify(suppliers));

  loadSuppliers();
  closeForm();

  // optional: clear error after success
  errorMsg.innerText = "";
}
// edit
function editSupplier(index) {
  let s = suppliers[index];

  editIndex = index;

  document.getElementById("name").value = s.name;
  document.getElementById("phone").value = s.phone;
  document.getElementById("email").value = s.email;

  document.getElementById("formModal").classList.remove("hidden");
}
/* Delete */
function deleteSupplier(index) {
  suppliers.splice(index, 1);
  loadSuppliers();
}

/* Search */
function searchSupplier() {
  let value = document.getElementById("searchInput").value.toLowerCase();
  let rows = document.querySelectorAll("#supplierTable tr");

  rows.forEach(row => {
    let text = row.innerText.toLowerCase();
    row.style.display = text.includes(value) ? "" : "none";
  });
}

loadSuppliers();
