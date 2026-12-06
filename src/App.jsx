import { useState } from 'react'
import './App.css'

function App() {

  let [counter , irfan ] = useState(25)

  const Addvalue = () =>{
    console.log("value added" , counter);
    irfan(counter + 1)
    
  }

  const RemoveValue = () =>{
    console.log("value Removed" , counter);
    irfan(counter - 1)
  }

  

  return(
    <div>
      <h1>irfan pathan</h1>
      <h3>Counter value: {counter}</h3>

      <button onClick={Addvalue}>Add value {counter}</button>
      <button onClick={RemoveValue}>Remove value {counter}</button>

      <footer>Count:{counter}</footer>
    </div>
  )

}

export default App
