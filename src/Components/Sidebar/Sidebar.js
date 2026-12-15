import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiX, FiHome, FiUsers, FiActivity,
  FiClipboard, FiFileText, FiBookOpen, FiSettings,
} from 'react-icons/fi';
import logo from './logo.png';
import './Sidebar.css';

const opciones = [
  { to: '/', texto: 'Dashboard', icono: <FiHome /> },
  { to: '/usuarios', texto: 'Usuarios', icono: <FiUsers /> },
  { to: '/actividades', texto: 'Actividades', icono: <FiActivity /> },
  { to: '/asignaciones', texto: 'Asignaciones', icono: <FiClipboard /> },
  { to: '/evaluaciones', texto: 'Evaluaciones', icono: <FiFileText /> },
  { to: '/estudiantes', texto: 'Estudiantes', icono: <FiBookOpen /> },
  { to: '/configuracion', texto: 'Configuración', icono: <FiSettings /> },
];

function Sidebar({ onToggleMenu, onNavegar }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <button className="sidebar-cerrar" onClick={onToggleMenu} aria-label="Cerrar menú">
          <FiX size={20} />
        </button>
        <img className="sidebar-logo" src={logo} alt="Logo" />
      </div>

      <nav className="sidebar-nav">
        {opciones.map((o) => (
          <NavLink
            key={o.to}
            to={o.to}
            end={o.to === '/'}
            onClick={onNavegar}
            className={({ isActive }) => `sidebar-link ${isActive ? 'activo' : ''}`}
          >
            {o.icono}
            <span>{o.texto}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;