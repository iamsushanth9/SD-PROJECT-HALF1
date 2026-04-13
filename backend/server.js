const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Import User model
const User = require("./models/User");
const Project = require("./models/Project");
// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/collabridge")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// ✅ SIGNUP API (put first or anywhere before listen)
app.post("/signup", async (req, res) => {
  console.log("SIGNUP HIT:", req.body); // 👈 ADD THIS

  const { role, fullName, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.json({ message: "User already exists" });
  }

  const newUser = new User({ role, fullName, email, password });
  await newUser.save();

  res.json({ message: "Signup successful" });
});


// ✅ LOGIN API (PUT HERE 👇)
// ✅ LOGIN API (FIXED)
app.post("/login", async (req, res) => {
  console.log("LOGIN HIT:", req.body); // 👈 ADD THIS

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || user.password !== password) {
    return res.json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", user });
});

app.post("/create-project", async (req, res) => {
  try {
    const project = new Project(req.body);

    const saved = await project.save();

    console.log("PROJECT SAVED:", saved);

    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

app.get("/my-projects/:userId", async (req, res) => {
  try {
    const projects = await Project.find({
      founderId: req.params.userId,
    });

    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

app.get("/all-projects", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
});
// Start server (ALWAYS LAST)
app.listen(5000, () => {
  console.log("Server running on port 5000");
});