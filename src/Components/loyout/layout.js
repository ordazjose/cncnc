import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import Topbar from '../Topbar/Topbar';
import './layout.css';

function Layout() {
  // Abierto por defecto en escritorio, cerrado en celular
  const [menuAbierto, setMenuAbierto] = useState(() => window.innerWidth > 768);

  const alternarMenu = () => setMenuAbierto((a) => !a);
  const alNavegar = () => {
    if (window.innerWidth <= 768) setMenuAbierto(false);
  };

  return (
    <div className={`layout ${menuAbierto ? 'menu-abierto' : 'menu-cerrado'}`}>
      <Sidebar onToggleMenu={alternarMenu} onNavegar={alNavegar} />
      {/* Fondo oscuro detrás del menú en celular */}
      <div className="overlay" onClick={alternarMenu} />
      <div className="main-area">
        <Topbar onToggleMenu={alternarMenu} />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;