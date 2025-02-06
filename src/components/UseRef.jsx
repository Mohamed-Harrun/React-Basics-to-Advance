import React from 'react'
import { useRef} from 'react'

const UseRef = () => {
  const inputRef = useRef();
  const display = ()=>{
    console.log(inputRef.current.value);
    
  }
  return (
    <div>
      <h1>Input</h1>
      <input type="text"
      ref={inputRef}
      />
      <p>Inshallah {inputRef.current?.value}</p>
      <button onClick={display}>Show Input</button>
    </div>
  )
}

export default UseRef