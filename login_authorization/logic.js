const jwt = require("jsonwebtoken");

const SECRET = "secret123";

function generateToken(email, role = "client", verify = false) {
  const payload = {
    email: email,
    role: role,
    verified: verify,
  };

  return jwt.sign(payload, SECRET, { expiresIn: "1h" });
}

function verifyAccess(token) {
  try {
    const decoded = jwt.verify(token, SECRET);
    return decoded;
  } catch (err) {
    return null;
  }
}

module.exports = { generateToken, verifyAccess };