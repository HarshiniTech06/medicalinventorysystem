const BASE_URL = "http://127.0.0.1:5000";

let billItems = [];
let total = 0;

// Load medicines
async function loadMedicines() {
    const res = await fetch(`${BASE_URL}/api/medicines`);
    const medicines = await res.json();

    const select = document.getElementById("medicineSelect");
    select.innerHTML = "";

    medicines.forEach(med => {
        const option = document.createElement("option");
        option.value = med.id;
        option.textContent = `${med.name} (₹${med.price})`;
        option.dataset.price = med.price;
        select.appendChild(option);
    });
}

loadMedicines();

// Add item to bill
function addItem() {
    const select = document.getElementById("medicineSelect");
    const quantity = parseInt(document.getElementById("quantity").value);

    const medicine_id = select.value;
    const name = select.options[select.selectedIndex].text;
    const price = parseFloat(select.options[select.selectedIndex].dataset.price);

    const subtotal = quantity * price;

    total += subtotal;

    billItems.push({
        medicine_id,
        quantity,
        price,
        subtotal
    });

    document.getElementById("totalAmount").textContent = total;

    const row = `
        <tr>
            <td>${name}</td>
            <td>${price}</td>
            <td>${quantity}</td>
            <td>${subtotal}</td>
        </tr>
    `;

    document.getElementById("billTable").innerHTML += row;
}

// Save bill
async function saveBill() {
    const customer_name = document.getElementById("customerName").value;

    await fetch(`${BASE_URL}/api/bill`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            customer_name,
            items: billItems,
            total_amount: total
        })
    });

    alert("Bill Saved Successfully!");
    location.reload();
}