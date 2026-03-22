// function JobCard({ job }) {
//   return (
//     <div style={{
//       border: "1px solid gray",
//       padding: "10px",
//       margin: "10px"
//     }}>
//       <h3>{job.title}</h3>
//       <p>{job.company}</p>
//       <p>{job.location}</p>
//       <button>
//         Favorite Jobs ⭐
//       </button>
//     </div>
//   )
// }
// export default JobCard

// function JobCard({ job}) {
//   return (
//     <div className="col-md-4 mb-4">
//       <div className="card shadow-sm h-100">
//         <div className="card-body d-flex flex-column">
//           <h5 className="card-title">{job.title}</h5>

//           <p className="card-text">
//             <strong>Company:</strong> {job.company} <br />
//             <strong>Location:</strong> {job.location}
//           </p>

//           <button
//             className="btn btn-primary mt-auto"
//           >
//             ⭐ Favorite
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

function JobCard({ job, buttonText, onAction, disabled }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100">
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{job.title}</h5>

          <p className="card-text">
            <strong>Company:</strong> {job.company} <br />
            <strong>Location:</strong> {job.location}
          </p>

          <button
            className="btn btn-primary mt-auto"
            disabled={disabled}
            onClick={() => onAction(job)}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}




export default JobCard;