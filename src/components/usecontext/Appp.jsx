import React, { createContext, useState } from 'react'
import Container from './Container'

export const themeContext = createContext();

const Appp = () => {
    const [theme, setTheme] = useState("Light");

    const toggleTheme = () => {
        setTheme((curr) => curr==="Light" ? "dark" : "Light");
    }
  return (
    <themeContext.Provider value={{
        theme,
    }}>
        <button onClick={toggleTheme}>Toggle Theme</button>
        <h1>App Component</h1>
        <Container />
    </themeContext.Provider>
  )
}

export default Appp