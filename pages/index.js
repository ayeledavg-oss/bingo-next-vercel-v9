
import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>🎉 Welcome to Bingo</h1>
      <p>Select your option:</p>
      <Link href="/demo"><button>Play Demo</button></Link>
      <br/><br/>
      <Link href="/play"><button>Join Multiplayer</button></Link>
    </div>
  )
}
