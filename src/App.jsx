import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [input, setinput] = useState('');
  const [Item, setItem] = useState([]);


   const addItem = () => {
        if(input.trim() == "") return;
        setItem([...Item, input]);
        setinput("");
      }
  
  return (
    
    <>
      <h1>My Name is Muhammad Faizan</h1>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
      <p>Count: {count}</p>

      <input type="text" value={input} onChange={(e)=>setinput(e.target.value)}/>
      <button onClick={addItem}>Add</button>

      <ul>
        {Item.map((item, index)=>{
          return <li key={index}>{item}</li>
        })}
      </ul>
     
    </>
  )
}

export default App
