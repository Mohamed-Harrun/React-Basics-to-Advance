import React, { useContext } from 'react'
import { themeContext } from './Appp'



const User = () => {

    const {theme} = useContext(themeContext);

    
    const textStyle = {
        backgroundColor: theme==="Light" ? "white" : "black",
        color: theme=== "Light" ? "black" : "white"
    }
  return (
    <div>
        <h1 style={textStyle}>User component</h1>
    </div>
  )
}

export default User