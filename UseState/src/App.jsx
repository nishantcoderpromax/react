import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function increaseNum(){
    setCount(count+1)

  }
  function decreaseNum(){
    setCount(count-1)
  }
  function plusNum(){
    setCount(count+5)
  }

  return (
    <div>
      <h1>Value of num is {count}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={plusNum}>+5</button>
    </div>

  )
}

export default App
