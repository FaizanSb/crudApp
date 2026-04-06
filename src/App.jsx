import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [input, setinput] = useState('');
  const [Item, setItem] = useState([]);
  const [dltInput, setdltInput] = useState('');

   const addItem = () => {
        if(input.trim() == "") return;
        setItem([...Item, input]);
        setinput("");
        alert("Added");
      }
    
    const deleteItem = (input) => {
        setItem(Item.filter((item)=> item !== input));
        if(input.trim() == "") return;
        if(!Item.includes(input)) {
            alert("Not found");
            return;
        };
        setdltInput("");
        alert("Deleted");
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
      
      <input type="text" placeholder='Enter name to delete' value={dltInput} onChange={(e)=>setdltInput(e.target.value)}/>
      <button onClick={() => deleteItem(dltInput)}>Delete</button>

     
    </>
  )
}

export default App
