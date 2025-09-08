import API from '../lib/api';
export default function ItemCard({ item }){
  async function claim(){ try{ const res = await API.post(`/api/items/${item._id}/claim`); alert('Claimed! CO2 saved: '+ res.data.co2Saved); location.reload(); } catch(err){ alert('Err: '+ err?.response?.data?.msg || err.message); } }
  return (
    <div style={{border:'1px solid #ddd',padding:8,borderRadius:6}}>
      <img src={item.imageUrl ? (process.env.NEXT_PUBLIC_API_URL + item.imageUrl) : '/placeholder.png'} style={{width:'100%',height:160,objectFit:'cover'}}/>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <p>{item.location} • {item.condition}</p>
      <button onClick={claim}>Claim</button>
    </div>
  )
}
