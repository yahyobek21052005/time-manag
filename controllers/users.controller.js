const fs = require("fs/promises");
const path = require("path");
const bcrypt = require("bcrypt");
const { TOKEN } = require("../config/config");

const userFilePath = path.join(__dirname, "../db/user.json");

async function registerUser(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be longer than 6" });
  }

  const userFile = await fs.readFile(userFilePath, "utf-8");
  const users = JSON.parse(userFile);

  const userExist = users.find((user) => user.email === email);
  if (userExist) {
    return res.status(400).json({ message: "User already registered" });
  }

  // which algorthim bcrypt uses
  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    email,
    password: hashPassword,
    token: TOKEN,
  };

  users.push(newUser);
  await fs.writeFile(userFilePath, JSON.stringify(users));

  return res.status(201).json({
    message: "User registered succesfully",
    user: { ...newUser, password: undefined },
  });
}

function loginUser(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and Password are required." });
  }

  const users = JSON.parse(fs.readFileSync(userFilePath, "utf-8"));

  const userExist = users.find((user) => user.email === email);
  if (!userExist) {
    return res.status(400).json({ message: "User not found" });
  }

  if (userExist.password !== password) {
    return res.status(400).json({ message: "Password is incorrect" });
  }

  return res.status(200).json({ message: "Login successful", token: TOKEN });
}

module.exports = { registerUser, loginUser };
