const BASE_URL = "http://127.0.0.1:5000";
function login(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value; 
    
    fetch(`${BASE_URL}/api/login`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            username:username,
            password:password
        })
    })
    .then(response=>response.json())
    .then(data=>{
        if(data.message=="Login successful"){
            localStorage.setItem("role",data.role)
            localStorage.setItem("username",username)
            window.location.href = "/dashboard/dashboard.html";
        }
        else{
            document.getElementById("message").innerText="Invalid Credentials";
        }
    })
    .catch(error=>{
        console.error("Error:",error)
    });
}
