import useSWR from 'swr';
import API from '../lib/api';
import ItemCard from '../components/ItemCard';
const fetcher = url => API.get(url).then(r => r.data);
export default function Browse(){ const { data: items } = useSWR('/api/items', fetcher);
  return (
    <div style={{padding:20}}>
      <h1>Browse Items</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
        {items?.map(it => <ItemCard key={it._id} item={it} />)}
      </div>
    </div>
  )
}
