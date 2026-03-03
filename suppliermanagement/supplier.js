const BASE_URL = "http://127.0.0.1:5000";

// Load suppliers when page loads
window.onload = fetchSuppliers;

async function addSupplier() {
    const supplier_name = document.getElementById("supplier_name").value;
    const contact_number = document.getElementById("contact_number").value;
    const email = document.getElementById("email").value;
    const address = document.getElementById("address").value;

    await fetch(`${BASE_URL}/api/suppliers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            supplier_name,
            contact_number,
            email,
            address
        })
    });

    alert("Supplier Added ✅");
    fetchSuppliers();
}

async function fetchSuppliers() {
    const res = await fetch(`${BASE_URL}/api/suppliers`);
    const suppliers = await res.json();

    const table = document.getElementById("supplierTable");
    table.innerHTML = "";

    suppliers.forEach(s => {
        table.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.supplier_name}</td>
                <td>${s.contact_number}</td>
                <td>${s.email}</td>
                <td>${s.address}</td>
                <td>
                    <button onclick="deleteSupplier(${s.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

async function deleteSupplier(id) {
    await fetch(`${BASE_URL}/api/suppliers/${id}`, {
        method: "DELETE"
    });

    alert("Deleted ✅");
    fetchSuppliers();
}