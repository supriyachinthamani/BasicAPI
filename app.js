const mongoose = require('mongoose');
const express = require('express');
const app = express();

app.use(express.json());

main()
.then((res)=>{
    console.log("mongodb connected successfully");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const postschema = new mongoose.Schema({
    name : String ,
    age : Number,
})

const postmodel = mongoose.model("postmodel",postschema);

//post
app.post("/post",async (req,res)=>{
    try{
        const post1 = new postmodel({
            name : req.body.name,
            age : req.body.age,
        })
         const data = await post1.save();
         res.json(data);
    }
    catch(err){
        res.json({msg : err.message});
    }
})

//get
app.get("/post" , async(req,res)=>{
    try{
        const post = await postmodel.find();
        res.json(post);
    }
    catch(err){
        res.json({msg : err.message});
    }

})

//findbyid
app.get("/post/:id",async (req,res)=>{
    try{
        const id = req.params.id;
        const post = await postmodel.findById(id);
        res.json(post);
    }
    catch(err){
        res.json({msg : err.message});
    }
})

//update
app.put("/post/:id",async(req,res)=>{
    try{
        const id = req.params.id;
        const updpost = await postmodel.findByIdAndUpdate(
            id,
            {
                name : req.body.name,
                age : req.body.age,
            },
            {new:true}
        );
        res.json(updpost);
        
    }
    catch(err){
        res.json({msg : err.message});
    }
})

//delete
app.delete("/post/:id", async(req,res)=>{
    try{
        const id = req.params.id;
        const delpost = await postmodel.findByIdAndDelete(id);
        res.json(delpost);
    }
    catch(err){
        res.json({msg : err.message});
    }

})

app.get("/",(req,res)=>{
    console.log("server is working");
})

app.listen(8080,()=>{
    console.log("app is listening");
})  