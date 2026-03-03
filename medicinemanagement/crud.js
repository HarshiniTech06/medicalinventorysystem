const BASE_URL = "http://127.0.0.1:5000/api/medicines";

function loadMedicines() {
    fetch(BASE_URL)
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("medicineTable");
        table.innerHTML = "";

        data.forEach(med => {
            table.innerHTML += `
                <tr>
                    <td>${med.id}</td>
                    <td>${med.name}</td>
                    <td>${med.batch_no}</td>
                    <td>${med.expiry_date}</td>
                    <td>${med.price}</td>
                    <td>${med.quantity}</td>
                    <td>${med.supplier_id || ''}</td>
                    <td>
                        <button class="edit-btn" onclick='editMedicine(${JSON.stringify(med)})'>Edit</button>
                        <button class="delete-btn" onclick="deleteMedicine(${med.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    });
}

function showForm() {
    document.getElementById("medicineForm").style.display = "block";
}

function hideForm() {
    document.getElementById("medicineForm").style.display = "none";
    clearForm();
}

function clearForm() {
    document.getElementById("medicineId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("batch_no").value = "";
    document.getElementById("expiry_date").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("supplier_id").value = "";
}

function saveMedicine() {
    const id = document.getElementById("medicineId").value;

    const medicineData = {
        name: document.getElementById("name").value,
        batch_no: document.getElementById("batch_no").value,
        expiry_date: document.getElementById("expiry_date").value,
        price: document.getElementById("price").value,
        quantity: document.getElementById("quantity").value,
        supplier_id: document.getElementById("supplier_id").value
    };

    if (id) {
        fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(medicineData)
        })
        .then(res => res.json())
        .then(() => {
            loadMedicines();
            hideForm();
        });
    } else {
        fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(medicineData)
        })
        .then(res => res.json())
        .then(() => {
            loadMedicines();
            hideForm();
        });
    }
}

function editMedicine(med) {
    showForm();
    document.getElementById("medicineId").value = med.id;
    document.getElementById("name").value = med.name;
    document.getElementById("batch_no").value = med.batch_no;
    document.getElementById("expiry_date").value = med.expiry_date;
    document.getElementById("price").value = med.price;
    document.getElementById("quantity").value = med.quantity;
    document.getElementById("supplier_id").value = med.supplier_id;
}

function deleteMedicine(id) {
    if (confirm("Are you sure you want to delete this medicine?")) {
        fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        })
        .then(res => res.json())
        .then(() => loadMedicines());
    }
}

loadMedicines();