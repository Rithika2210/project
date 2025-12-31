import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './component/Dashboard.jsx'
import Counter from './component/Counter.jsx'
function App(){
  const [name,setName]=useState("Rithi")
  const [occ,setOcc]=useState("Student")
  function nameChange(){
    setName("Rithika")
    setOcc("Developer")
    console.log("name changed",name)
    console.log("occ changed",occ)

  }
  return (
    <>
    <Dashboard name={name} occ={occ} nameChange={nameChange}/> 
  <Counter/>
  </>
  )
}

export default App
