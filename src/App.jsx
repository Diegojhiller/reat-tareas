
import React, { useState } from 'react';
import { Login } from '/src/components/Login.jsx';
import { Register } from '/src/components/Register.jsx';

export const App = () => {
    
    const [user, setUser] = useState(''); 
    const handleLogin = (username) => {
        setUser(username);
    }

    const handleLogout = () => {
        setUser('');
    }

    return (
        <div>
            {
            user ? (
             <div>
                <h1>¡Hola de nuevo {user}!</h1>
                <button onClick={handleLogout}>Logout</button>
            </div>
                )
                : (
                    <h1>Bienvenido. inicia sesión o registrate.</h1>
                )
            }
            <hr />
            <div style={{ display: 'flex', gap: '30px' }}>
                <Login handleLogin={handleLogin} />
                <Register />
            </div>
        </div>
    )
}