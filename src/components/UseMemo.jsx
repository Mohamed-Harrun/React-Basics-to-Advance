import React from 'react'
import { useState,useMemo } from 'react'
const UseMemo = () => {
    const [number,setNumber] = useState(0);
    const [dark,setDark] = useState(false);

    const doubleNumber = useMemo(()=>slowFunction(number),[number]);

    
    const themeStyles = {
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black",
    }


  return (
    <div>
        <input type="number" value={number} onChange={(e)=> setNumber(e.target.value)}/>
        <button onClick={()=> setDark((curr)=> !curr)}>Toggle Theme</button>
        <div style={themeStyles}>{doubleNumber}</div>
    </div>
  )
}

export default UseMemo

function slowFunction (num){
    for (let i=0; i<1000000000; i++ ){}
    return num * 2;
}