import { createContext, useState } from "react";

//Create a context onject for Authentication
//This will store and share the login and globally
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    //Create a state to store the logged in information
    const [user, setUser] = useState(null);

    //Function to login the user
    const login = (name) => {
        setUser({ name });
    }

    //Function to logout the user
    const logout = () => {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, setUser }}>
            {/* All Wrapped Components can access auth context */}
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider