import axios from "axios";
import { useEffect, useState } from "react";
import JobCard from "./JobCard";

import { getDocs, collection, doc, deleteDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function FavoriteJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setloading] = useState(true);
  const [savedJobs, setSavedJobs] = useState([]);
  useEffect(() => {
    const fetchFavorites = async () => {
      const snapshot = await getDocs(collection(db, "favorites"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setJobs(data);
      setloading(false);
    };

    fetchFavorites();
  }, []);

  console.log(jobs);
  const removeJob = async (job) => {
    await deleteDoc(doc(db, "favorites", job.id));

    alert("Job removed from favorites ❌");

    setJobs(jobs.filter((j) => j.id !== job.id));
  };

  return (
    <div className="container mt-4">
      <h2 className="text-danger text-center mb-4">Favorite Jobs</h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary"></div>
          <p>Loading Jobs...</p>
        </div>
      ) : (
        <div className="row">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              buttonText={"❌ Remove Favorite"}
              disabled={savedJobs.includes(job.id)}
              onAction={removeJob}
            />
          ))}
        </div>
      )}
    </div>
  );
}
