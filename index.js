const express=require("express");
const cors=require("cors");
const { MongoClient } = require("mongodb");

const app=express();
app.use(cors());
app.use(express.json());

app.post("/save",(req,res)=>{
    const url="mongodb+srv://rajbengade_db_user:VR4BlZ4J0bZjvrzx@wn-app.6ctxkyo.mongodb.net/?retryWrites=true&w=majority&appName=wn-app";
    const con=new MongoClient(url);
    const db=con.db("wn_app");
    const coll=db.collection("student");
    const doc={"name":req.body.name, "choice":req.body.choice};
    coll.insertOne(doc)
    .then(result => res.send(result))
    .catch(error => res.send(error));
});

app.listen(9000,()=>{console.log("ready to load @ 9000");});
