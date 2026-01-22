import { useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0);
  const [form,setForm] = useState(0);


  return (
    <>
     <h1>Counter</h1>
     <div className='card'>Count is {count}</div>
     <div>
      <button onClick={()=>setCount((pre)=> pre + 1)} style={{margin:"0 5px"}}>Increase</button>
      <button onClick={()=>setCount((pre)=> Math.max(pre - 1 , 0))}  style={{margin:"0 5px"}}>Decrease</button>
      <button onClick={()=>setCount(0)}  style={{margin:"0 5px"}}>Reset</button>
     </div>
     <div style={{margin:"10px 0"}}>
      <input style={{ width: "100px" , border: "1px solid white" , margin: "0 5px" , padding: "0.6em 1.2em"}} value={form} onChange={(e)=>setForm(Number(e.target.value))}type="text"  />
      <button onClick={()=>{setCount(Number(form)); setForm(0);}}>Set to {form}</button>
     </div>  
    </>
  )
}

export default App
