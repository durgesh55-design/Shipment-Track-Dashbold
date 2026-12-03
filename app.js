const table = document.getElementById("shipmentTable");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("statusFilter");
const modal = document.getElementById("shipmentModal");
const modalContent = document.getElementById("modalContent");

function renderTable(data) {
  table.innerHTML = "";

  data.forEach((s) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${s.id}</td>
      <td>${s.customer}</td>
      <td>${s.pickup} → ${s.destination}</td>
      <td>
        <span class="status ${
          s.status === "Pending"
            ? "pending"
            : s.status === "In Transit"
            ? "transit"
            : "delivered"
        }">${s.status}</span>
      </td>
      <td>
        <button onclick="viewDetails('${s.id}')">View</button>
      </td>
    `;

    table.appendChild(row);
  });
}

function viewDetails(id) {
  const s = shipments.find((x) => x.id === id);

  modalContent.innerHTML = `
    <p><b>Shipment ID:</b> ${s.id}</p>
    <p><b>Customer:</b> ${s.customer}</p>
    <p><b>Phone:</b> ${s.phone}</p>
    <p><b>Email:</b> ${s.email}</p>
    <p><b>Route:</b> ${s.pickup} → ${s.destination}</p>
    <p><b>Date:</b> ${s.date}</p>
    <p><b>Status:</b> ${s.status}</p>
  `;

  modal.showModal();
}

function closeModal() {
  modal.close();
}

function applyFilters() {
  const search = searchInput.value.toLowerCase();
  const status = filterSelect.value;

  const filtered = shipments.filter((s) => {
    const matchSearch =
      s.id.toLowerCase().includes(search) ||
      s.customer.toLowerCase().includes(search);

    const matchStatus =
      status === "All" || s.status === status;

    return matchSearch && matchStatus;
  });

  renderTable(filtered);
}

searchInput.addEventListener("input", applyFilters);
filterSelect.addEventListener("change", applyFilters);

renderTable(shipments);
