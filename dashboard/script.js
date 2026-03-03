// -----------------------------
// Simulate logged-in user info
// -----------------------------
const user = {
    username: "Harshini D",
    role: "Inventory Manager"
};

// Display user info in header
document.getElementById("username").textContent = user.username;
document.getElementById("role").textContent = user.role;

function gotoadd(){
    window.location.href="/addmedicines/am.html";
}
function gotoview(){
    window.location.href="/medicinemanagement/crud.html";
}
function suppliermanagement(){
    window.location.href="/suppliermanagement/supplier.html";
}
function billingpage(){
    window.location.href="/billingpage/billing.html"
}

// -----------------------------
// Function to fetch medicines and update dashboard
// -----------------------------
async function updateDashboard() {
    try {
        // Fetch medicines from Flask backend
        const response = await fetch('http://127.0.0.1:5000/api/medicines');
        const medicines = await response.json();

        // Total medicines
        const totalMedicines = medicines.length;

        // Low stock: quantity < 10
        const lowStocks = medicines.filter(m => m.quantity < 10).length;

        // Expiring soon: within 30 days
        const expiringSoon = medicines.filter(m => {
            const expiryDate = new Date(m.expiry_date);
            const today = new Date();
            const diffDays = (expiryDate - today) / (1000 * 60 * 60 * 24);
            return diffDays <= 30;
        }).length;

        // Total suppliers
        const suppliersSet = new Set(medicines.map(m => m.supplier_id));
        const totalSuppliers = suppliersSet.size;

        // Update HTML
        document.getElementById("totalMedicines").textContent = totalMedicines;
        document.getElementById("LowStocks").textContent = lowStocks;
        document.getElementById("expiringSoon").textContent = expiringSoon;
        document.getElementById("totalSuppliers").textContent = totalSuppliers;

        // Optional: Highlight alerts
        document.getElementById("LowStocks").style.color = lowStocks > 5 ? 'red' : 'black';
        document.getElementById("expiringSoon").style.color = expiringSoon > 3 ? 'orange' : 'black';

    } catch (err) {
        console.error("Error fetching medicines:", err);
    }
  
}

// -----------------------------
// Call update on page load
// -----------------------------
updateDashboard();

// Optional: Auto-refresh every 60 seconds
setInterval(updateDashboard, 60000);