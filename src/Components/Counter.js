import React from 'react'
import { useState } from 'react'

const Counter = () => {

    const[ counter , setcounter] =useState(1);

    const addtoggle = ()=>{
        console.log("Counter increased by 1")
        setcounter(counter + 2)
    }

    const removetoggle =()=>{
          console.log("Counter decrease by 1")
          setcounter(counter - 1)
        }
  return (
    <div>
       <p>we are making counter with the help pf usestate hook </p>
        <h4>Counter is : {counter}</h4>  
        <button onClick={addtoggle}> Add count</button>
        <button onClick={removetoggle}>Remove count</button>
    </div>
  )
}

export default Counter
