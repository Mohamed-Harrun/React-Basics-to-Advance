import React, { useMemo } from 'react'
import { useState } from 'react'
import List from './List';
const UseCallback = () => {
    const [number,setNumber] = useState(0);
    const [dark,setDark] = useState(false);

    const getitems = useMemo(()=>{    
        return [number+1, number+2, number+3];
    },[number])
    
    const theme = {
        backgroundColor : dark? "black": "white",
        color : dark? "white" : "black",
    }
  return (
    <div style={theme}>
        <input type="text"
        value={number} 
        onChange={(e)=> setNumber(parseInt(e.target.value))}
        />
        <button onClick={()=> setDark((curr) => !curr)}>Toggle Theme</button>
        <List getItems={getitems} />
    </div>
  )
}

export default UseCallback