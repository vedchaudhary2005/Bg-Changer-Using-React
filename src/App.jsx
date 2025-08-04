import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("red")

  return (
    <>
      <div 
        className='h-screen w-full flex justify-center items-center'
        style={{ backgroundColor: color }}
      >
        <div className='flex flex-wrap justify-center gap-3 shadow-2xl bg-white px-3 py-2 rounded-2xl'>
          <button 
            onClick={() => setColor("red")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "red"}}
          >Red</button>
          <button
            onClick={() => setColor("green")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "green"}}
          >Green</button>
          <button
            onClick={() => setColor("blue")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "blue"}}
          >Blue</button>
          <button
            onClick={() => setColor("pink")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "pink"}}
          >Pink</button>
          <button
            onClick={() => setColor("yellow")}
            className='outline-none px-4 py-1 rounded-full text-black shadow-lg'
            style={{backgroundColor: "yellow"}}
          >Yellow</button>
          <button
            onClick={() => setColor("black")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "black"}}
          >Kala</button>
        </div> 
      </div>
    </>
  )
}

export default App
