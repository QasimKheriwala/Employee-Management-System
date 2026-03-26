const express = require("express")
const router = express.Router()
const db = require("../db")

/* BASIC STATS */

router.get("/stats",(req,res)=>{

let stats={}

db.query("SELECT COUNT(*) total FROM users WHERE role='employee'",(e,r)=>{

stats.employees=r[0].total

db.query("SELECT COUNT(*) total FROM tasks",(e2,r2)=>{

stats.tasks=r2[0].total

db.query("SELECT COUNT(*) total FROM tasks WHERE status='Completed'",(e3,r3)=>{

stats.completed=r3[0].total

db.query("SELECT COUNT(*) total FROM attendance WHERE date=CURDATE()",(e4,r4)=>{

stats.attendance=r4[0].total

res.json(stats)

})

})

})

})

})

/* TASK STATUS DISTRIBUTION */

router.get("/taskstats",(req,res)=>{

db.query(
"SELECT status, COUNT(*) total FROM tasks GROUP BY status",
(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

/* ATTENDANCE HOURS PER EMPLOYEE */

router.get("/hours",(req,res)=>{

const sql=`
SELECT users.name,
SUM(hours_worked) as hours
FROM attendance
JOIN users ON users.id=attendance.user_id
GROUP BY users.name
`

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

module.exports = router