const express = require("express");
const router = express.Router();
const Student = require("../models/Student");


// INSERT
router.post("/add", async (req,res)=>{
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});


// READ
router.get("/", async (req,res)=>{
    const students = await Student.find();
    res.json(students);
});


// UPDATE
router.put("/update/:id", async (req,res)=>{
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(student);
});


// DELETE
router.delete("/delete/:id", async (req,res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.json({message:"Student deleted"});
});

module.exports = router;