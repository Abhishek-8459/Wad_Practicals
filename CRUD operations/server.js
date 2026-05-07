const express = require("express");
const mongoose = require("mongoose"); // mongoose is similar to that of the hibernate in spring
const bodyParser = require("body-parser");// used for reading the JSON data.

// the importing part is now over.

const app = express();
//we have created an express app now.

app.use(bodyParser.json());
// means that when a json file comes than convert it to a js object.

mongoose.connect("mongodb://localhost:27017/testdb").then(()=>{
    console.log("MongoDB Connected");
}).catch((err) => {
    console.log(err);
});

const stud = new mongoose.Schema({
    name:{
        type: String
    },
    email:{
        type: String,
        required : true,
        
    }, 
    mobile:{
        type: String
    }
});

const Student = mongoose.model("students" ,stud );



//Create
app.post("/addStudent" ,async (req , res) => {
    const student = new Student(req.body);
    await student.save();
    res.send("Student Added");
});

//Read
app.get("/getStudents" , async (req,res) =>{
    const student = await Student.find();
    res.json(student);
});

//update
app.put("/updateStudent/:email" , async (req , res) => {
    await Student.findOneAndUpdate({email : req.params.email }, req.body);
    res.send("Updated Sucessfully!!");
});

//delete
app.delete("/deleteStudent/:email" , async (req , res) => {
    await Student.findOneAndDelete(
        {
        email : req.params.email
    }
    );
    res.send("Deleted Sucessfully!!");
});

app.listen(3000 , () => {
    console.log("Server running on http://localhost:3000");
})