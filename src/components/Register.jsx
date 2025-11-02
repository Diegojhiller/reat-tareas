
import { useForm } from '/src/hooks/useForm.js';

export const Register = () => {
    const initialForm = {
        username: '',
        email: '',
        password: '',
        firstname: '',
        lastname: '',
    };

    const { 
        username, email, password, firstname, lastname, 
        formState, handleChange, handleReset 
    } = useForm(initialForm);

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log('--- Datos de Registro ---');
        console.log(formState);
        
        handleReset();
    }

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <h2>Registro de Usuario</h2>
            <input name="username" placeholder="Nombre de Usuario" value={username} onChange={handleChange} />
            <input name="email" placeholder="Correo Electrónico" value={email} onChange={handleChange} />
            <input name="password" type="password" placeholder="Contraseña" value={password} onChange={handleChange} />
            <input name="firstname" placeholder="Nombre" value={firstname} onChange={handleChange} />
            <input name="lastname" placeholder="Apellido" value={lastname} onChange={handleChange} />
            <button type="submit">Registrar</button>
        </form>
    )
}