const mysql=require("mysql2")

const db=mysql.createConnection({

host:"localhost",
user:"root",
// password:"YOUR_PASSWORD",
database:"company_system"

})

db.connect(err=>{

if(err) console.log(err)
else console.log("MySQL Connected")

})

module.exports=db