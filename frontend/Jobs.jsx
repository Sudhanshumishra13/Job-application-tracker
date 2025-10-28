import React, { useEffect, useState } from 'react'
import API from '../api'
import JobCard from '../components/JobCard'

export default function Jobs(){
  const [jobs,setJobs]=useState([])
  const [form,setForm]=useState({ company:'', position:'', status:'applied', notes:'' })
  const fetch = async ()=>{ try{ const res = await API.get('/jobs'); setJobs(res.data) }catch(e){} }
  useEffect(()=>{ fetch() },[])
  const submit = async e =>{
    e.preventDefault()
    try{ await API.post('/jobs', form); setForm({ company:'', position:'', status:'applied', notes:'' }); fetch() }catch(e){ alert('error') }
  }
  const del = async id =>{ if(!confirm('Delete?')) return; await API.delete(`/jobs/${id}`); fetch() }
  return (
    <div className="container">
      <h2>Jobs</h2>
      <form onSubmit={submit} className="form-inline">
        <input value={form.company} onChange={e=>setForm({...form, company:e.target.value})} placeholder="Company" required />
        <input value={form.position} onChange={e=>setForm({...form, position:e.target.value})} placeholder="Position" required />
        <select value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
        <input value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} placeholder="Notes" />
        <button type="submit">Add</button>
      </form>

      <div className="jobs-list">
        {jobs.map(j=> <JobCard key={j._id} job={j} onDelete={del} />)}
      </div>
    </div>
  )
}
