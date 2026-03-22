import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Props_ClassComponent() {
  const [jobs, setJobs] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    // fetch("https://jsonfakery.com/jobs")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     setJobs(data)
    axios
      .get("http://localhost:5000/api/jobs")
      .then((res) => {
        setJobs(res.data || []);
        setloading(false);
      })
      .catch((error) => console.error(error));
  }, []);
  console.log(jobs);

  return (
    <div>
      <h2>Job Data</h2>
      { loading ? (
        <p>Loading...</p>
    ): jobs.length ===0 ? (
        <p>No Jobs Found</p>
    ):(
      jobs.map((job) => (
          <li key={job.id}>
            {job.title}- {job.company}
          </li>
        ))
      )}
    </div>
  );
}
