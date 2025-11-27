import { Navigate } from "react-router-dom";

export const PrivateRoutes = ({ children }) => {
  const isLogged = localStorage.getItem("isLogged");

  // Si existe el login, muestro los hijos (Home)
  // Si NO existe, redirijo al Login
  return isLogged ? children : <Navigate to="/login" />;
};
