const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connect
// MongoDB connect (new way)
mongoose.connect("mongodb://127.0.0.1:27017/jobportal")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


// Recruiter Schema
const recruiterSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  companyName: String,
  password: String,
});

const Recruiter = mongoose.model("Recruiter", recruiterSchema);

// Job Schema
const jobSchema = new mongoose.Schema({
  recruiterId: mongoose.Schema.Types.ObjectId,
  companyName: String,
  title: String,
  description: String,
  location: String,
  createdAt: { type: Date, default: Date.now },
});

const Job = mongoose.model("Job", jobSchema);

// Application Schema
const applicationSchema = new mongoose.Schema({
  jobId: mongoose.Schema.Types.ObjectId,
  candidateName: String,
  resume: String,
  status: { type: String, default: "Applied" },
});

const Application = mongoose.model("Application", applicationSchema);

// JWT Secret
const JWT_SECRET = "mysecretkey";

// Recruiter Register
app.post("/api/recruiters/register", async (req, res) => {
  const { name, email, companyName, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    const recruiter = new Recruiter({ name, email, companyName, password: hashed });
    await recruiter.save();

    const recruiterData = {
      id: recruiter._id,
      name: recruiter.name,
      email: recruiter.email,
      companyName: recruiter.companyName,
    };

    res.json({ success: true, recruiter: recruiterData });
  } catch (err) {
    res.status(400).json({ error: "Email already exists" });
  }
});

// Recruiter Login
app.post("/api/recruiters/login", async (req, res) => {
  const { email, password } = req.body;
  const recruiter = await Recruiter.findOne({ email });
  if (!recruiter) return res.status(401).json({ error: "Invalid email" });

  const match = await bcrypt.compare(password, recruiter.password);
  if (!match) return res.status(401).json({ error: "Invalid password" });

  const token = jwt.sign({ id: recruiter._id }, JWT_SECRET, { expiresIn: "1h" });

  const recruiterData = {
    id: recruiter._id,
    name: recruiter.name,
    email: recruiter.email,
    companyName: recruiter.companyName,
  };

  res.json({ success: true, token, recruiter: recruiterData });
});

// Middleware to verify recruiter
const authRecruiter = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ error: "No token provided" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.recruiterId = decoded.id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// Post Job
app.post("/api/jobs", authRecruiter, async (req, res) => {
  const recruiter = await Recruiter.findById(req.recruiterId);
  const { title, description, location } = req.body;

  const job = new Job({
    recruiterId: recruiter._id,
    companyName: recruiter.companyName, // 👈 recruiter ki company attach
    title,
    description,
    location,
  });

  await job.save();
  res.json({ success: true, job });
});

// Get all jobs (Job seekers will see companyName also)
app.get("/api/jobs", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

// Get recruiter’s posted jobs
app.get("/api/jobs/recruiter", authRecruiter, async (req, res) => {
  const jobs = await Job.find({ recruiterId: req.recruiterId });
  res.json(jobs);
});

// Apply for a job
app.post("/api/applications", async (req, res) => {
  const { jobId, candidateName, resume } = req.body;
  const newApp = new Application({ jobId, candidateName, resume });
  await newApp.save();
  res.json({ success: true, application: newApp });
});

// Get applicants for a job
app.get("/api/applications/:jobId", authRecruiter, async (req, res) => {
  const apps = await Application.find({ jobId: req.params.jobId });
  res.json(apps);
});

app.listen(5000, () => console.log("Recruiter backend running on http://localhost:5000"));
