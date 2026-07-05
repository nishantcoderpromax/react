import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './index.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="parent">
      <Card user="Nishant" age={18} dob = "21/08/2005"></Card>

    </div>
    
  )
}

export default App
