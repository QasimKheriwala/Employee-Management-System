const express=require("express")
const router=express.Router()
const db=require("../db")

router.post("/login",(req,res)=>{

const {username,password}=req.body

db.query(
"SELECT * FROM users WHERE username=? AND password=?",
[username,password],
(err,result)=>{

if(err) return res.status(500).json(err)

if(result.length===0)
return res.status(401).json({message:"Invalid login"})

const user=result[0]

res.json({
id:user.id,
name:user.name,
role:user.role
})

})

})

module.exports=router