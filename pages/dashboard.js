import { useEffect, useState } from 'react';
import API from '../lib/api';
export default function Dashboard(){
  const [data, setData] = useState(null);
  useEffect(()=>{ async function load(){ try{ const res = await API.get('/api/users/me'); setData(res.data); } catch(e){ console.error(e); } } load(); },[]);
  if (!data) return <p>Loading...</p>;
  return (
    <div style={{padding:20}}>
      <h1>Dashboard</h1>
      <p>Name: {data.user.name}</p>
      <p>Points: {data.user.points}</p>
      <p>CO₂ saved: {data.co2Saved.toFixed(2)} kg</p>
      <h2>Donated</h2>
      {data.donated.map(i=> <div key={i._id}>{i.title}</div>)}
      <h2>Claimed</h2>
      {data.claimed.map(i=> <div key={i._id}>{i.title}</div>)}
    </div>
  )
}
