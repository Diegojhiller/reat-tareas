import { Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { PrivateRoutes } from "./PrivateRoutes";
import { PublicRoutes } from "./PublicRoutes";

export const AppRouter = () => {
  return (
    <Routes>
      {/* RUTAS PÚBLICAS (Login y Registro) */}
      {/* Solo accesibles si NO estás logueado */}
      <Route
        path="login"
        element={
          <PublicRoutes>
            <LoginPage />
          </PublicRoutes>
        }
      />

      <Route
        path="register"
        element={
          <PublicRoutes>
            <RegisterPage />
          </PublicRoutes>
        }
      />

      {/* RUTAS PRIVADAS (Home) */}
      {/* Solo accesibles si ESTÁS logueado */}
      <Route
        path="/*"
        element={
          <PrivateRoutes>
            <HomePage />
          </PrivateRoutes>
        }
      />
    </Routes>
  );
};
