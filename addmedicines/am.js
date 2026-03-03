const BASE_URL="http://127.0.0.1:5000"
document.getElementById("username").textContent=localStorage.getItem("username");
document.getElementById("role").textContent=localStorage.getItem("role");

document.getElementById("medicineform").addEventListener("submit",function(e){
    e.preventDefault();

const medicineData={
    name: document.getElementById("name").value,
    batch_no: document.getElementById("batch_no").value,
    expiry_date: document.getElementById("expiry_date").value,
    price: parseFloat(document.getElementById("price").value),
    quantity: parseInt(document.getElementById("quantity").value),
    supplier_id: parseInt(document.getElementById("supplier_id").value) || null
};

fetch(`${BASE_URL}/api/medicines`,{
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(medicineData)
})
.then(response=>response.json())
.then(data=>{
    document.getElementById("message").textContent=data.message;
    document.getElementById("medicineform").reset();
})
.catch(error=>{
    console.error("Error",error)
    document.getElementById("message").textContent = "Error adding medicine!";
    document.getElementById("message").style.color = "red";
});
});

