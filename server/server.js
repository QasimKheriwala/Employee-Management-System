const express=require("express")
const cors=require("cors")
const bodyParser=require("body-parser")

const app=express()

app.use(cors())
app.use(bodyParser.json())

const auth=require("./routes/auth")
const users=require("./routes/users")
const tasks=require("./routes/tasks")
const attendance=require("./routes/attendance")
const dashboard=require("./routes/dashboard")

app.use("/api/auth",auth)
app.use("/api/users",users)
app.use("/api/tasks",tasks)
app.use("/api/attendance",attendance)
app.use("/api/dashboard",dashboard)

app.listen(5300,()=>{

console.log("Server running on port 5300")

})