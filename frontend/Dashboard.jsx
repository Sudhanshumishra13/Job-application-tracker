import React, { useEffect, useState } from 'react'
import API from '../api'

export default function Dashboard(){
  const [stats, setStats] = useState([])
  useEffect(()=>{ API.get('/jobs/stats/summary').then(r=>setStats(r.data)).catch(()=>{}) },[])
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <div className="stats">
        {stats.length===0 && <p>No data yet</p>}
        {stats.map(s=> (
          <div key={s._id} className="card">
            <h3>{s._id}</h3>
            <p>{s.count}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
