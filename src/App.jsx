import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Component/Navbar'
import Shop from './Component/Shop'
import User from './Component/User'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Shop/>
      <User/>
    </>
  )
}

export default App
