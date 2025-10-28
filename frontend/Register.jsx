import React, { useState } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const nav = useNavigate()
  const submit = async e =>{
    e.preventDefault()
    try{
      const res = await API.post('/auth/register',{ name, email, password })
      localStorage.setItem('token', res.data.token)
      nav('/dashboard')
    }catch(err){ alert(err.response?.data?.msg || 'Registration failed') }
  }
  return (
    <form className="form" onSubmit={submit}>
      <h2>Register</h2>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
      <button type="submit">Register</button>
    </form>
  )
}
