import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const onLogout = () => {
    if (confirm("¿Cerrar sesión?")) {
      logout();
      nav("/login");
    }
  };

  return (
    <header className="navbar">
      <div className="container-page flex items-center justify-between">
        <Link to="/" className="logo">Mi Tienda</Link>
        <nav className="flex items-center gap-3">
          {user && <span className="text-sm text-slate-600">Hola, {user.nombre}</span>}
          {user ? (
            <button className="btn" onClick={onLogout}>Salir</button>
          ) : (
            <Link className="btn" to="/login">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
