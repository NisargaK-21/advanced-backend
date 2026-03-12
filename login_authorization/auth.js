const express = require("express");
const { generateToken, verifyAccess } = require("./logic");

const app = express();
app.use(express.json());

const users = [
  {
    email: "nisargakshetty@gmail.com",
    password: "nisarga12",
  },
];

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (user) => user.email === email && user.password === password
  );

  if (user) {
    const token = generateToken(email);

    res.status(200).json({
      message: "Login successful",
      token: token,
    });
  } else {
    res.status(401).json({
      message: "Invalid email or password",
    });
  }
});

app.get("/music", (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Token required",
    });
  }

  const token = authHeader.split(" ")[1];

  const verified = verifyAccess(token);

  if (verified) {
    res.status(200).json({
      message: ["Mungaru Male", "Kantara", "Sonu Nigam"],
    });
  } else {
    res.status(403).json({
      message: "Invalid or expired token",
    });
  }
});
app.listen(4000, () => {
  console.log("Auth server running on port 4000");
});