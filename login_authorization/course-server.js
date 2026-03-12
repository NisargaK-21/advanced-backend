const express = require("express");
const students = require("./students");
const sendVerificationEmail = require("./mailer");
const { authenticate } = require("./middleware");
const { generateToken, verifyAccess } = require("./logic");

const app = express();
app.use(express.json());

app.post("/register", (request, response) => {
  const { name, email, password, confirm_password } = request.body;

  if (password == confirm_password) {
    const token = generateToken(email, "client", true);

    students.push({
      email: email,
      name: name,
      token: token,
      access: false,
    });

    sendVerificationEmail(email, token);

    response.json({ message: "Success" });
  }
});

app.get("/verify", (request, response) => {
  try {
    const token = request.query.token;

    const user = verifyAccess(token);

    const student = students.find((stu) => stu.email == user.email);

    if (!student) {
      return response.status(401).json({ message: "NO user exist" });
    }

    student.access = true;
    student.verified = true;

    response.json({ message: "success" });
  } catch (error) {
    response.json(error);
  }
});

app.post("/dashboard", authenticate, (request, response) => {
  response.json({
    students: students,
  });
});

app.post("/admin/dashboard", authenticate, (request, response) => {
  response.json({
    students: students,
  });
});

app.get("/", (req,res)=>{
    res.send("Server working");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});