const express=require("express")
const router=express.Router()
const db=require("../db")

router.get("/",(req,res)=>{

db.query(
"SELECT id,name,username FROM users WHERE role='employee'",
(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

router.post("/create",(req,res)=>{

const {name,username,password}=req.body

db.query(
"INSERT INTO users(name,username,password,role) VALUES (?,?,?,'employee')",
[name,username,password],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Employee created"})

})

})

router.delete("/delete/:id",(req,res)=>{

db.query(
"DELETE FROM users WHERE id=?",
[req.params.id],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Employee deleted"})

})

})

router.post("/update",(req,res)=>{

const {id,name,username}=req.body

db.query(
"UPDATE users SET name=?,username=? WHERE id=?",
[name,username,id],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Employee updated"})

})

})

module.exports=router