import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiSettings, FiLogOut, FiMenu } from "react-icons/fi";
import "./Topbar.css";
import Button from '../Button/Button';

function Topbar({ onToggleMenu }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const [tema, setTema] = useState(() => localStorage.getItem('tema') || 'claro');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);
    localStorage.setItem('tema', tema);
  }, [tema]);

  const cambiarTema = () => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'));

  // Cierra el menú al hacer clic fuera o presionar Escape
  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleLogout = () => {
    setOpen(false);
    // TODO: limpiar sesión y redirigir al login
  };

  return (
    <header className="topbar">
      <button
        className="hamburguesa"
        onClick={onToggleMenu}
        aria-label="Abrir o cerrar menú"
        >
        <FiMenu size={26} />
        </button>
        <div className="topbar-derecha">
          <Button onClick={cambiarTema}>
            {tema === 'claro' ? 'Modo oscuro' : 'Modo claro'}
          </Button>
          <div className="topbar-user" ref={menuRef}>
            <button
              className="topbar-user-btn"
              onClick={() => setOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={open}
              aria-label="Menú de usuario"
              >
            <FiUser size={22} />
            </button>

          {open && (
            <ul className="topbar-menu" role="menu">
              <li role="none">
                <Link role="menuitem" to="/perfil" onClick={() => setOpen(false)}>
                  <FiUser /> Mi perfil
                </Link>
              </li>
              <li role="none">
                <Link role="menuitem" to="/configuracion" onClick={() => setOpen(false)}>
                  <FiSettings /> Configuración
                </Link>
                
              </li>
              <li role="none">
                <button role="menuitem" onClick={handleLogout}>
                  <FiLogOut /> Cerrar sesión
                </button>
              </li>
            </ul>
          )}
          </div>
        </div>
    </header>
  );
}

export default Topbar;