const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 👉 DIRECT MongoDB URL (NO .env)
mongoose.connect("YOUR_MONGODB_URL_HERE")
.then(()=>console.log("MongoDB Connected ✅"))
.catch(err=>console.log(err));

// Schema
const Contact = mongoose.model("Contact", {
  name:String,
  email:String,
  message:String
});

// Route
app.post("/contact", async (req,res)=>{
  try{
    const newData = new Contact(req.body);
    await newData.save();
    res.json({message:"Message Saved ✅"});
  }catch{
    res.json({message:"Error ❌"});
  }
});

// Test
app.get("/", (req,res)=>{
  res.send("Server Running 🚀");
});

app.listen(5000, ()=>{
  console.log("Server running on http://localhost:5000");
});