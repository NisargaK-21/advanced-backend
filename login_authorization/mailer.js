require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "nisargakshetty@gmail.com",
    pass: process.env.password,
  },
});

function sendVerificationEmail(email, token) {
  const link = `http://localhost:3000/verify?token=${token}`;

  const options = {
    from: "nisargakshetty@gmail.com",
    to: email,
    subject: "Verify your email",
    html: `<h1>Verify your account</h1>
           <a href="${link}">Verify</a>`,
  };

  transporter.sendMail(options, (err, info) => {
    if (err) {
      console.log(err);
    } else {
      console.log("Email sent:", info.response);
    }
  });
}

module.exports = sendVerificationEmail;