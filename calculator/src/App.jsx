import './App.css'
import { Calculator } from './calculator'
import { useState } from 'react'

function App() {
  let [initial , update] = useState('')
  return (
    <div className = "container">
      <Calculator initial = {initial} update = {update}></Calculator>
    </div>
  )
}

export default App
