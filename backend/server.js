// import express from "express";
// import mongoose from "mongoose";

// const app=express();
// app.use(express.json());

// mongoose
//      .connect("mongodb+srv://Nisarga:Nisarga%402134@cluster0.v4rynwi.mongodb.net/student_data")
//      .then(()=>console.log("Connected to MongoDB"))
//      .catch((err)=>console.log(err));

// const studentSchema=new mongoose.Schema({
//    name:String,
//    age:Number,
//    email:String,
//    password:String
// });

// const Student=mongoose.model("Student",studentSchema);


// app.post("/api/students",async(req,res)=>{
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
// })

// app.get("/api/students", async (req, res) => {
//     try {
//         const { name, age } = req.query;
//         const filter = {};
//         if (name) {
//             filter.name = name;
//         }   
//         if (age) {
//             filter.age = Number(age);
//         }
//         const students = await Student.find(filter);

//         res.status(200).json(students);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });


// app.put("/api/students/:id", async (req, res) => {
//     try {
//         const updated = await Student.findByIdAndUpdate(
//             req.params.id,
//             req.body,
//             { new: true }
//         );
//         if (!updated) {
//             return res.status(404).json({ message: "Student not updated" });
//         }
//         res.status(200).json(updated);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });



// app.delete("/api/students/:id", async (req, res) => {
//     try {
//         const deleted = await Student.findByIdAndDelete(req.params.id);
//         if (!deleted) {
//             return res.status(404).json({ message: "Student not found" });
//         }
//         res.status(200).json({ message: "Student deleted successfully" });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });


// app.listen(5000,()=>{
// console.log("Server running on port 5000");
// })







// import express from "express";
// import mongoose from "mongoose";
// import studentRoutes from "./routes/studentRoutes.js";

// const app=express();
// app.use(express.json());

// mongoose.connect("mongodb+srv://Nisarga:Nisarga%402134@cluster0.v4rynwi.mongodb.net/new-data")


// app.use("/api/students",studentRoutes);


// app.listen(5000,()=>{
//     console.log("Server running on port 5000");
// })






import express from "express";
import mongoose from "mongoose";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/students", studentRoutes);
const MONGO_URI = "mongodb+srv://Nisarga:Nisarga%402134@cluster0.v4rynwi.mongodb.net/new-data";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(5000, () => {
      console.log("Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed:", err.message);
  });


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});
