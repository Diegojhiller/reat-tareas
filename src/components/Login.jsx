
import { useForm } from '/src/hooks/useForm.js';

export const Login = ({ handleLogin }) => { 

    const { email, password, handleChange, handleReset } = useForm({
        email: '',
        password: ''
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        const username = email.split('@')[0];
        
        handleLogin(username);

        handleReset();
    }

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <h2>Iniciar Sesión</h2>
            <input 
                type="email"
                placeholder="Correo electrónico"
                name="email"
                value={email}
                onChange={handleChange}
            />
            <input 
                type="password"
                placeholder="Contraseña"
                name="password"
                value={password}
                onChange={handleChange}
            />
            <button type="submit">Login</button>
        </form>
    )
}