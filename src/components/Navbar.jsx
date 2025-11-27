import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();

  const onLogout = () => {
    // 1. Borramos el token del storage
    localStorage.removeItem("isLogged");

    // 2. Redireccionamos al login y reemplazamos historial
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-slate-900 px-4 py-3 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-white text-xl font-bold hover:text-indigo-400 transition-colors"
        >
          MyApp 🚀
        </Link>

        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm hidden md:inline">
            user@example.com
          </span>
          <button
            onClick={onLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};
