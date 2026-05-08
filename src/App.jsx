import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const[bgColor,setBgColor] = useState("white");
  const [color,setColor] = useState("blue");
  
  return (
    <>
    <div > 
      <h1 style ={{backgroundColor : bgColor,  color : color ,height:"100px"}}>{count}</h1>
    </div>
     <button id="inc" onClick ={()=>{
      setCount(count+1);
      setBgColor("green");
      setColor("black");
     }}>increment</button>
     <button id="dec" onClick ={()=>{
      setCount(count-1);
      setBgColor("red");
      setColor("white");
     }}>decrement</button>
    </>
  )
}

export default App
