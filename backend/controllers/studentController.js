// import {Student} from "../models/Student.js";

// export const createStudent=async(req,res)=>{
//     try{
//         const {name,age,email,password}=req.body;
//         if(!name || !email){
//             return res.status(400).json({message:"Name and email are required"});
//         }
//         if(age < 18){
//             return res.status(400).json({message:"Age must be greater than 18"});
//         }
//         const existing =await Student.findOne({email});
//         if(existing){
//             return res.status(400).json({message:"Email already exists"});
//         }

//         const student=new Student({name,age,email,password});
//         await student.save();
//         console.log("Student saved successfully");
//         console.log("Student created:",student._id);
//         res.status(201).json(student);
//     }catch(err){
//         res.status(500).json({message:err.message});
//     }

// }





import { Student } from "../models/Student.js";


export const createStudent = async (req, res) => {
  try {
    const { name, age, email, password, gender, course, isActive } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    if (age < 18) {
      return res.status(400).json({ message: "Age must be greater than 18" });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const student = new Student({
      name,
      age,
      email,
      password,
      gender,
      course,
      isActive
    });

    await student.save();

    res.status(201).json(student);

  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};


export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().select("-password");
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

