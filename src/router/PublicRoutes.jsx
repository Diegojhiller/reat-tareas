import { Navigate } from "react-router-dom";

export const PublicRoutes = ({ children }) => {
  const isLogged = localStorage.getItem("isLogged");

  // Si NO está logueado, dejo que vea el Login/Registro
  // Si YA está logueado, lo mando al Home
  return !isLogged ? children : <Navigate to="/" />;
};
