import React from 'react'
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const NavBar = () => {
    const {user, login, logout} = useContext(AuthContext);

  return (
    <div>
        {user ? (
            <>
                <span>Welcome, {user.name}!</span>
                <button onClick={logout}>Logout</button>    
            </>
        ) : (
            <button onClick={() => login('AmyPo')}>Login</button>
        )}
    </div>
  )
}

export default NavBar