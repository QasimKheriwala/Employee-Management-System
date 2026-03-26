const API="http://localhost:5300"

async function login(){

const username=document.getElementById("username").value
const password=document.getElementById("password").value

const res=await fetch(API+"/api/auth/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({username,password})

})

const data=await res.json()

if(data.message){

document.getElementById("error").innerText="Invalid login"

return

}

localStorage.setItem("user",JSON.stringify(data))

if(data.role==="admin")
window.location="admin.html"
else
window.location="employee.html"

}