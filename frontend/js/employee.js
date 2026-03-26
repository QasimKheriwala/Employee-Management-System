const API="http://localhost:5300"

const user=JSON.parse(localStorage.getItem("user"))

if(!user || user.role!=="employee"){
window.location="index.html"
}

function logout(){
localStorage.removeItem("user")
window.location="index.html"
}

/* SIDEBAR NAV */

function showSection(section){

document.getElementById("tasksSection").style.display="none"
document.getElementById("attendanceSection").style.display="none"

document.getElementById(section+"Section").style.display="block"

}

/* CLOCK IN */

async function clockIn(){

await fetch(API+"/api/attendance/clockin",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({user_id:user.id})

})

loadAttendance()

}

/* CLOCK OUT */

async function clockOut(){

await fetch(API+"/api/attendance/clockout",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({user_id:user.id})

})

loadAttendance()

}

/* LOAD TASKS */

async function loadTasks(){

const res=await fetch(API+"/api/tasks/employee/"+user.id)

const tasks=await res.json()

const table=document.getElementById("taskTable")

table.innerHTML=""

tasks.forEach(task=>{

const locked=task.status==="Completed"

table.innerHTML+=`

<tr>

<td>${task.title}</td>

<td>
<span class="status ${task.status}">
${task.status}
</span>
</td>

<td>

<select 
${locked?"disabled":""}
onchange="updateTask(${task.id},this.value)">

<option ${task.status==="Pending"?"selected":""}>Pending</option>
<option ${task.status==="Ongoing"?"selected":""}>Ongoing</option>
<option ${task.status==="Completed"?"selected":""}>Completed</option>

</select>

</td>

</tr>

`

})

}

/* UPDATE TASK */

async function updateTask(id,status){

await fetch(API+"/api/tasks/update",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({id,status})

})

loadTasks()

}

/* LOAD ATTENDANCE */

async function loadAttendance(){

const res=await fetch(API+"/api/attendance/employee/"+user.id)

const data=await res.json()

const table=document.getElementById("myAttendance")

table.innerHTML=""

data.forEach(a=>{

table.innerHTML+=`

<tr>

<td>${a.date}</td>
<td>${a.clock_in}</td>
<td>${a.clock_out || "-"}</td>
<td>${a.hours_worked || "-"}</td>

</tr>

`

})

}

loadTasks()
loadAttendance()