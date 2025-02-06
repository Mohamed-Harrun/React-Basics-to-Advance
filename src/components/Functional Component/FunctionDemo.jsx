import React, { useState,useEffect } from 'react'

const FunctionDemo = () => {
    const [first,setFirst] = useState(0);
    const [second,setSecond] = useState(100);

     useEffect(() => {
      console.log("First Value Changed");
    }, [])
    
  return (
    <div>
        <h1>{first}</h1>
        <h2>{second}</h2>

        <button onClick={()=> setFirst(curr =>curr+1)}>Add First</button>
        <button onClick={()=> setSecond(curr =>curr+1)}>Add Second</button>
    </div>
  )
}

export default FunctionDemo