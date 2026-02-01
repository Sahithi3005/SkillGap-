
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const roles = [
  {
    role: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    jobs: ["https://www.linkedin.com/jobs/", "https://www.naukri.com/"]
  },
  {
    role: "Backend Developer",
    skills: ["Node.js", "Express", "MongoDB", "APIs"],
    jobs: ["https://www.linkedin.com/jobs/", "https://www.naukri.com/"]
  }
];

app.get("/api/roles", (req, res) => res.json(roles));

app.post("/api/evaluate", (req, res) => {
  const score = req.body.score;
  let level = score >= 70 ? "Good Fit" : "Needs Improvement";
  res.json({ level });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
