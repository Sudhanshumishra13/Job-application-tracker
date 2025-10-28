import React from 'react'
export default function JobCard({job, onEdit, onDelete}){
  return (
    <div className="job-card">
      <h4>{job.company} - {job.position}</h4>
      <p>Status: {job.status}</p>
      <p>Applied: {new Date(job.appliedOn).toLocaleDateString()}</p>
      <div className="actions">
        <button onClick={()=>onEdit && onEdit(job)}>Edit</button>
        <button onClick={()=>onDelete(job._id)}>Delete</button>
      </div>
    </div>
  )
}
