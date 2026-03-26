const express=require("express")
const router=express.Router()
const db=require("../db")
const {Parser}=require("json2csv")

// CLOCK IN

router.post("/clockin",(req,res)=>{

const {user_id}=req.body

db.query(
"INSERT INTO attendance(user_id,date,clock_in) VALUES (?,CURDATE(),CURTIME())",
[user_id],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Clock in recorded"})

})

})


// CLOCK OUT

router.post("/clockout",(req,res)=>{

const {user_id}=req.body

const sql=`
UPDATE attendance
SET clock_out=CURTIME(),
hours_worked=TIMESTAMPDIFF(MINUTE,clock_in,CURTIME())/60
WHERE user_id=? AND date=CURDATE()
`

db.query(sql,[user_id],(err,result)=>{

if(err) return res.status(500).json(err)

res.json({message:"Clock out recorded"})

})

})


// GET ALL ATTENDANCE

router.get("/all",(req,res)=>{

db.query("SELECT * FROM attendance",(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})


// GET EMPLOYEE ATTENDANCE

router.get("/employee/:id",(req,res)=>{

db.query(
"SELECT * FROM attendance WHERE user_id=? ORDER BY date DESC",
[req.params.id],
(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})




// CURRENTLY ACTIVE EMPLOYEES

router.get("/active",(req,res)=>{

const sql=`
SELECT users.name,attendance.clock_in
FROM attendance
JOIN users ON users.id=attendance.user_id
WHERE attendance.clock_out IS NULL
`

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})




// EXPORT CSV

router.get("/export",(req,res)=>{

db.query("SELECT * FROM attendance",(err,data)=>{

if(err) return res.status(500).json(err)

const parser=new Parser()
const csv=parser.parse(data)

res.header("Content-Type","text/csv")
res.attachment("attendance.csv")
res.send(csv)

})

})

module.exports=router