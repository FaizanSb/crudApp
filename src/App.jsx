import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [input, setinput] = useState('');
  const [Item, setItem] = useState([]);
  const [dltInput, setdltInput] = useState('');
  
  const [OldItems, setOldItems] = useState('');
  const [NewItems, setNewItems] = useState('');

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

    const updateItem = () => {
        if(OldItems.trim() == "" || NewItems.trim() == "") return;
        if(!Item.includes(OldItems)) {
            alert("Not found");
            return;
        };
        setItem(Item.map((item) => item === OldItems ? NewItems : item));
        setOldItems("");
        setNewItems("");
        alert("Updated");
    }
  
  return (
    
    <>
      <h1>My Name is Muhammad Faizan</h1>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
      <p>Count: {count}</p>

      <input type="text" value={input} onChange={(e)=>setinput(e.target.value)}/>
      <button onClick={addItem}>Add</button>

      <h1>My List</h1>
      <ul>
        {Item.map((item, index)=>{
          return <li key={index}>{item}</li>
        })}
      </ul>
      
      <input type="text" placeholder='Enter name to delete' value={dltInput} onChange={(e)=>setdltInput(e.target.value)}/>
      <button onClick={() => deleteItem(dltInput)}>Delete</button>

      <input type="text" placeholder='Enter Old item' value={OldItems} onChange={(e)=>setOldItems(e.target.value)}/>
      <input type="text" placeholder='Enter New Item' value={NewItems} onChange={(e)=>setNewItems(e.target.value)} />
      <button onClick={updateItem}>Update</button>
    </>
  )
}

export default App
