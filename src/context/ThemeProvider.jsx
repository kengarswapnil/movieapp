import React, { createContext, useState } from 'react'

export const themeContext = createContext();

const ThemeProvider = ({children}) => {
  const [theme,setTheme] = useState('light');
  function Toggle(){
    setTheme((prev) =>theme === 'light'?'dark':'light')
  }
  return (
    <themeContext.Provider value={{theme,Toggle}}>
      {children}
    </themeContext.Provider>
  )
}

export default ThemeProvider
