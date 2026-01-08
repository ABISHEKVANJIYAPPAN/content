import { createContext, useState } from "react";  

//Create context
export const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    //Create a state to store the theme information
    const [theme, setTheme] = useState("light");    
    //Function to change the theme
    //If current theme is light, change to dark and vice versa
    const toggleTheme = () => {
        // setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
        setTheme(theme === "light" ? "dark" : "light");
    }
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {/* All Wrapped Components can access theme context */}
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider;