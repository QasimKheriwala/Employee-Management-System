const API="http://localhost:5300"

const user=JSON.parse(localStorage.getItem("user"))

if(!user || user.role!=="admin"){
window.location="index.html"
}

/* LOGOUT */

function logout(){
localStorage.removeItem("user")
window.location="index.html"
}

/* NAVIGATION */

function show(section){

document.getElementById("dashboard").style.display="none"
document.getElementById("employees").style.display="none"
document.getElementById("tasks").style.display="none"
document.getElementById("attendance").style.display="none"

document.getElementById(section).style.display="block"

}

/* =========================
   DASHBOARD STATS
========================= */

async function loadStats(){

const res=await fetch(API+"/api/dashboard/stats")
const data=await res.json()

document.getElementById("empCount").innerText=data.employees
document.getElementById("taskCount").innerText=data.tasks
document.getElementById("completeCount").innerText=data.completed
document.getElementById("attCount").innerText=data.attendance

}

loadStats()

/* =========================
   ACTIVE EMPLOYEES
========================= */

async function loadActiveEmployees(){

const res=await fetch(API+"/api/attendance/active")
const data=await res.json()

const table=document.getElementById("activeEmployees")

table.innerHTML=""

data.forEach(emp=>{

table.innerHTML+=`

<tr>

<td>${emp.name}</td>
<td>${emp.clock_in}</td>

</tr>

`

})

}

loadActiveEmployees()

/* =========================
   EMPLOYEE MANAGEMENT
========================= */

async function loadEmployees(){

const res=await fetch(API+"/api/users")
const data=await res.json()

const table=document.getElementById("employeeTable")
const select=document.getElementById("taskEmployee")

if(!table) return

table.innerHTML=""
select.innerHTML=""

data.forEach(emp=>{

table.innerHTML+=`

<tr>

<td>${emp.id}</td>

<td>
<input value="${emp.name}" id="name_${emp.id}">
</td>

<td>
<input value="${emp.username}" id="user_${emp.id}">
</td>

<td>

<button onclick="updateEmployee(${emp.id})">Update</button>
<button onclick="deleteEmployee(${emp.id})">Delete</button>

</td>

</tr>

`

select.innerHTML+=`<option value="${emp.id}">${emp.name}</option>`

})

}

loadEmployees()

async function createEmployee(){

const name=document.getElementById("empName").value
const username=document.getElementById("empUsername").value
const password=document.getElementById("empPassword").value

await fetch(API+"/api/users/create",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,username,password})

})

loadEmployees()

}

async function deleteEmployee(id){

await fetch(API+"/api/users/delete/"+id,{
method:"DELETE"
})

loadEmployees()

}

async function updateEmployee(id){

const name=document.getElementById("name_"+id).value
const username=document.getElementById("user_"+id).value

await fetch(API+"/api/users/update",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({id,name,username})

})

loadEmployees()

}

/* =========================
   TASK MANAGEMENT
========================= */

async function createTask(){

const title=document.getElementById("taskTitle").value
const assigned_to=document.getElementById("taskEmployee").value
const priority=document.getElementById("taskPriority").value

await fetch(API+"/api/tasks/create",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({title,assigned_to,priority})

})

alert("Task Assigned")

loadKanban()

}

/* =========================
   TASK KANBAN BOARD
========================= */

async function loadKanban(){

const res=await fetch(API+"/api/tasks")
const tasks=await res.json()

const pending=document.getElementById("pendingTasks")
const ongoing=document.getElementById("ongoingTasks")
const completed=document.getElementById("completedTasks")

if(!pending) return

pending.innerHTML=""
ongoing.innerHTML=""
completed.innerHTML=""

tasks.forEach(task=>{

const card=`<div class="taskCard">${task.title}</div>`

if(task.status==="Pending") pending.innerHTML+=card
if(task.status==="Ongoing") ongoing.innerHTML+=card
if(task.status==="Completed") completed.innerHTML+=card

})

}

loadKanban()

/* =========================
   ATTENDANCE TABLE
========================= */

async function loadAttendance(){

const res=await fetch(API+"/api/attendance/all")
const data=await res.json()

const table=document.getElementById("attendanceTable")

if(!table) return

table.innerHTML=""

data.forEach(a=>{

table.innerHTML+=`

<tr>

<td>${a.user_id}</td>
<td>${a.date}</td>
<td>${a.clock_in}</td>
<td>${a.clock_out || "-"}</td>
<td>${a.hours_worked || "-"}</td>

</tr>

`

})

}

loadAttendance()

/* =========================
   EXPORT CSV
========================= */

function exportCSV(){

window.open(API+"/api/attendance/export")

}

/* =========================
   ANALYTICS CHARTS
========================= */

async function loadTaskChart(){

const res=await fetch(API+"/api/dashboard/taskstats")
const data=await res.json()

const labels=data.map(x=>x.status)
const values=data.map(x=>x.total)

new Chart(document.getElementById("taskChart"),{

type:"pie",

data:{
labels:labels,
datasets:[{
data:values
}]
},

options:{
responsive:true,
maintainAspectRatio:false
}

})

}

async function loadHoursChart(){

const res=await fetch(API+"/api/dashboard/hours")
const data=await res.json()

const labels=data.map(x=>x.name)
const values=data.map(x=>x.hours)

new Chart(document.getElementById("hoursChart"),{

type:"bar",

data:{
labels:labels,
datasets:[{
label:"Hours Worked",
data:values
}]
},

options:{
responsive:true,
maintainAspectRatio:false
}

})

}

loadTaskChart()
loadHoursChart()