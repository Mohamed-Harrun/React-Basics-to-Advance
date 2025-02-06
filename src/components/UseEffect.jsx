import React, { useState, useEffect } from 'react'

const UseEffect = () => {
       const [num,setNum] = useState(0);
       useEffect(() => {
         console.log("from UseEffect");
         setNum(200);
         console.log(num);
         
        return ()=>{
            setNum(0);
            console.log("memory cleaned");
            
        } 

    
       }, [num])
    
  return (
    <div>
        <h1>{num}</h1>
        <button onClick={()=>setNum(num+1)}>+</button>
        <button onClick={()=>setNum(num-1)}>-</button>
    </div>
  )
}

export default UseEffect