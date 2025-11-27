import { useNavigate, Link } from "react-router-dom";
import { useForm } from "../hooks/useForm";

export const LoginPage = () => {
  const navigate = useNavigate();

  const { email, password, onInputChange, onResetForm } = useForm({
    email: "",
    password: "",
  });

  const onLogin = (e) => {
    e.preventDefault();

    // Simulación: No validamos contraseña real, solo que haya escrito algo
    if (email.length <= 1 || password.length <= 1) return;

    // 1. Guardamos la "sesión" en el navegador
    localStorage.setItem("isLogged", "true"); // 'true' como string

    // 2. Redireccionamos al Home
    // replace: true evita que el usuario pueda volver atrás al login
    navigate("/", {
      replace: true,
    });

    onResetForm();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border border-slate-200">
        <h1 className="text-3xl font-extrabold text-slate-800 text-center mb-6">
          Iniciar Sesión
        </h1>

        <form onSubmit={onLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={onInputChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              placeholder="correo@ejemplo.com"
              autoComplete="off"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={onInputChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              placeholder="******"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Entrar
          </button>
        </form>

        <div className="mt-6 text-center text-slate-500 text-sm">
          ¿No tienes cuenta?{" "}
          <Link
            to="/register"
            className="text-indigo-600 hover:underline font-semibold"
          >
            Regístrate aquí
          </Link>
        </div>
      </div>
    </div>
  );
};
