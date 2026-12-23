const express=require("express");
const cors=require("cors");
const mysql2=require("mysql2");
const PORT=process.env.PORT || 9000;

const app=express();
app.use(cors());
app.use(express.json());

const con=mysql2.createConnection({
	user:"sql12843007",
	password:"9xiJDYXGwE",
	host:"sql12.freesqldatabase.com",
	database:"sql12843007"
});

app.post("/save",(req,res)=>{
	let name=req.body.name;
	let company=req.body.company;
	let salary=parseFloat(req.body.salary);
	
	let sql="insert into student(name,company,salary)values(?,?,?)";
	let data=[name,company,salary];

	con.execute(sql,data,(error,response)=>{
		if(error)
			res.send(error);
		else
			res.send(response);
	});
});

app.listen(PORT,()=>{
	console.log("ready@9000");
});