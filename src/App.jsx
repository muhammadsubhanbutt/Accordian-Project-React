import { useState } from 'react'
import './App.css'
import Accordian from './Components/Accordian'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<h2>Accordian</h2>
<Accordian/>
    </>
  )
}

export default App
