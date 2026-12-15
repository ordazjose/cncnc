import { Routes, Route } from 'react-router-dom';
import Layout from './Components/loyout/layout';
import Dashboard from './Components/Dashboard/Dashboard';

import './App.css';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/perfil" element={<h2>Mi perfil</h2>} />
        <Route path="/configuracion" element={<h2>Configuración</h2>} />
        <Route path="/usuarios" element={<h2>Usuarios</h2>} />
        <Route path="/actividades" element={<h2>Actividades</h2>} />
        <Route path="/asignaciones" element={<h2>Asignaciones</h2>} />
        <Route path="/evaluaciones" element={<h2>Evaluaciones</h2>} />
        <Route path="/estudiantes" element={<h2>Estudiantes</h2>} />
      </Route>
    </Routes>
  );
}

export default App;