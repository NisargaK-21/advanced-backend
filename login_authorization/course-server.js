// const express = require("express");
// const students = require("./students");
// const sendVerificationEmail = require("./mailer");
// const { authenticate } = require("./middleware");
// const { generateToken, verifyAccess } = require("./logic");

// const app = express();
// app.use(express.json());

// app.post("/register", (request, response) => {
//   const { name, email, password, confirm_password } = request.body;

//   if (password == confirm_password) {
//     const token = generateToken(email, "client", true);

//     students.push({
//       email: email,
//       name: name,
//       token: token,
//       access: false,
//     });

//     sendVerificationEmail(email, token);

//     response.json({ message: "Success" });
//   }
// });

// app.get("/verify", (request, response) => {
//   try {
//     const token = request.query.token;

//     const user = verifyAccess(token);

//     const student = students.find((stu) => stu.email == user.email);

//     if (!student) {
//       return response.status(401).json({ message: "NO user exist" });
//     }

//     student.access = true;
//     student.verified = true;

//     response.json({ message: "success" });
//   } catch (error) {
//     response.json(error);
//   }
// });

// app.post("/dashboard", authenticate, (request, response) => {
//   response.json({
//     students: students,
//   });
// });

// app.post("/admin/dashboard", authenticate, (request, response) => {
//   response.json({
//     students: students,
//   });
// });

// app.get("/", (req,res)=>{
//     res.send("Server working");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });





const express = require("express");
const students = require("./students");
const sendVerificationEmail = require("./mailer");
const { authenticate } = require("./middleware");
const { generateToken, verifyAccess } = require("./logic");

const app = express();
app.use(express.json());


app.post("/register", (request, response) => {
const { name, email, password, confirm_password } = request.body;

if (password !== confirm_password) {
return response.status(400).json({
message: "Passwords do not match",
});
}

const token = generateToken(email, "client", true);

console.log("Verification Token:", token);

students.push({
email: email,
name: name,
token: token,
access: false,
});

sendVerificationEmail(email, token);

response.json({
message: "Success. Verification email sent.",
});
});

app.get("/verify", (request, response) => {
  try {
    const token = request.query.token;

    if (!token) {
      return response.status(400).json({
        message: "Token missing",
      });
    }

    const user = verifyAccess(token);

    if (!user) {
      return response.status(401).json({
        message: "Invalid or expired token",
      });
    }

    const student = students.find((stu) => stu.email === user.email);

    if (!student) {
      return response.status(404).json({
        message: "User not found",
      });
    }

    student.access = true;
    student.verified = true;

    response.json({
      message: "Account verified successfully",
    });

  } catch (error) {
    console.error(error);
    response.status(500).json({
      message: "Verification failed",
    });
  }
});


app.post("/dashboard", authenticate, (request, response) => {
response.json({
message: "User Dashboard Access Granted",
students: students,
});
});


app.post("/admin/dashboard", authenticate, (request, response) => {
response.json({
message: "Admin Dashboard Access Granted",
students: students,
});
});


app.get("/", (req, res) => {
res.send("Server working");
});

app.listen(3000, () => {
console.log("Server running on port 3000");
});
