import { useState } from 'react';
import API from '../lib/api';
import CameraCapture from '../components/CameraCapture';
export default function Add(){
  const [form, setForm] = useState({ title:'', description:'', category:'Misc', condition:'Good', location:'', weightKgEstimate:1 });
  const [imageBlob, setImageBlob] = useState(null);
  const [msg, setMsg] = useState('');
  async function submit(e){
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k,v]) => fd.append(k, v));
    if (imageBlob) fd.append('image', imageBlob, 'photo.jpg');
    try{ await API.post('/api/items', fd, { headers: { 'Content-Type': 'multipart/form-data' } }); setMsg('Item added!'); } catch(err){ setMsg('Error: '+ err?.response?.data?.err || err.message); }
  }
  return (
    <div style={{padding:20}}>
      <h1>Add Item</h1>
      <form onSubmit={submit}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} /><br/>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /><br/>
        <input placeholder="Location" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} /><br/>
        <input type="number" min="0.1" step="0.1" value={form.weightKgEstimate} onChange={e=>setForm({...form, weightKgEstimate:e.target.value})} /><br/>
        <CameraCapture onImage={(b)=> setImageBlob(b)} />
        <button type="submit">Add</button>
      </form>
      <p>{msg}</p>
    </div>
  )
}
