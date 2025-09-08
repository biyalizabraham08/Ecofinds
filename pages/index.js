import Link from 'next/link';
import Header from '../components/Header';
export default function Home(){ return (
  <div>
    <Header />
    <main style={{padding:20}}>
      <h1 style={{color:'#116530'}}>Welcome to EcoFinds</h1>
      <p>Share, donate, and claim second-hand items for free.</p>
      <Link href="/browse">Browse items</Link>
    </main>
  </div>
) }
