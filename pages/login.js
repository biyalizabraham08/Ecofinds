import API from '../lib/api';
import { useState } from 'react';
export default function Login(){
  const [email,setEmail]=useState(''); const [pw,setPw]=useState('');
  async function submit(e){ e.preventDefault(); try{ const res=await API.post('/auth/login',{email,password:pw}); localStorage.setItem('ef_token', res.data.token); alert('Logged in'); } catch(e){ alert('Err'); } }
  return (<div style={{padding:20}}><h1>Login</h1><form onSubmit={submit}><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/><br/><input type="password" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)}/><br/><button>Login</button></form></div>)
}
