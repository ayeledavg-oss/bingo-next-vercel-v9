
import { useState } from 'react'

export default function Demo() {
  const [message, setMessage] = useState('Game starting soon...')

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1>🎲 Demo Bingo</h1>
      <p>{message}</p>
      <button onClick={() => setMessage('You Win! 🎉')}>Say Bingo</button>
    </div>
  )
}
