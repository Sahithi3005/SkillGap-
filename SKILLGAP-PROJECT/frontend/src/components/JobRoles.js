
import React, { useEffect, useState } from "react";

export default function JobRoles() {
  const [roles, setRoles] = useState([]);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/roles")
      .then(res => res.json())
      .then(setRoles);
  }, []);

  const submit = async () => {
    const res = await fetch("http://localhost:5000/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score })
    });
    const data = await res.json();
    setResult(data.level);
  };

  return (
    <div>
      {roles.map((r, i) => (
        <div key={i}>
          <h2>{r.role}</h2>
          <p>Skills: {r.skills.join(", ")}</p>
          <input type="range" min="0" max="100" onChange={e => setScore(e.target.value)} />
          <button onClick={submit}>Evaluate</button>
          <p>{result}</p>
          <a href={r.jobs[0]} target="_blank">Apply on LinkedIn</a>
        </div>
      ))}
    </div>
  );
}
