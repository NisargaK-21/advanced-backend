import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

let employees = [
  { id: 1, name: "Rahul", email: "rahul@gmail.com", salary: 50000 },
  { id: 2, name: "Raj", email: "raj@gmail.com", salary: 60000 },
  { id: 3, name: "Ravi", email: "ravi@gmail.com", salary: 100000 }
];

app.get("/employees", (req, res) => {
  res.status(200).json(employees); 
});

app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find(emp => emp.id === id);
  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }
  res.status(200).json(employee);
});

app.post("/employees", (req, res) => {
  const newEmployee = req.body;
  employees.push(newEmployee);
  res.status(201).json({ message: "Employee added successfully" });
});

app.delete("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = employees.some(emp => emp.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Employee not found" });
  }

  employees = employees.filter(emp => emp.id !== id);
  res.status(200).json({ message: "Employee deleted successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
