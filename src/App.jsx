import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [bgLight, setBgLight] = useState(true)

  const sayHello = () => alert("Hello — welcome to August's webpage!")
  const toggleBg = () => setBgLight((s) => !s)

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', background: bgLight ? '#ffffff' : '#e6f7ff' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1.25rem' }}>This is August's webpage</h1>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button onClick={sayHello}>Say Hello</button>

        <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>

        <button onClick={toggleBg}>{bgLight ? 'Toggle Background' : 'Light Mode'}</button>
      </div>
    </div>
  )
}

export default App
