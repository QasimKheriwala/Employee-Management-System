const express=require("express")
const router=express.Router()
const db=require("../db")

/* CREATE TASK */

router.post("/create",(req,res)=>{

const {title,assigned_to,priority}=req.body

db.query(
"INSERT INTO tasks(title,assigned_to,priority,status) VALUES (?,?,?,'Pending')",
[title,assigned_to,priority],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Task created"})

})

})

/* GET ALL TASKS */

router.get("/",(req,res)=>{

db.query("SELECT * FROM tasks",(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

/* GET EMPLOYEE TASKS */

router.get("/employee/:id",(req,res)=>{

db.query(
"SELECT * FROM tasks WHERE assigned_to=?",
[req.params.id],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

/* UPDATE TASK STATUS */

router.post("/update",(req,res)=>{

const {id,status}=req.body

/* prevent editing completed tasks */

db.query(
"SELECT status FROM tasks WHERE id=?",
[id],
(err,result)=>{

if(result[0].status==="Completed"){
return res.json({message:"Task already completed"})
}

db.query(
"UPDATE tasks SET status=? WHERE id=?",
[status,id],
(err2,result2)=>{

if(err2) return res.status(500).json(err2)

res.json({message:"Task updated"})

})

})

})

module.exports=router