import Link from 'next/link';
export default function Header({ user }){
  return (
    <header style={{padding:12,display:'flex',justifyContent:'space-between',alignItems:'center',background:'#fff',boxShadow:'0 1px 4px rgba(0,0,0,0.08)'}}>
      <div><a href='/' style={{fontSize:20,fontWeight:700,color:'#116530'}}>EcoFinds</a></div>
      <nav style={{gap:12,display:'flex',alignItems:'center'}}>
        <Link href="/browse">Browse</Link>
        <Link href="/add">Add Item</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/login">Login</Link>
      </nav>
    </header>
  )
}
