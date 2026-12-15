import React from 'react';
import Card from '../Card/Card';
import Barras from '../Graficos/barras/barras';
import RadarChart from '../Graficos/radar/radar';
import './Dashboard.css';

function Dashboard() {
  const personajes = ["Goku", "Vegeta", "Piccolo", "Gohan"];
  const poder = [95, 90, 70, 80];

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="card-container">
        <Card title="GOKU" description="Es un guerrero." />
        <Card title="VEGETA" description="Es un guerrero." />
        <Card title="PICCOLO" description="Es un guerrero." />
        <Card title="GOHAN" description="Es un guerrero." />
      </div>

      <div className="graficos-container">
        <Barras labels={personajes} valores={poder} />
        <RadarChart labels={personajes} valores={poder} />
      </div>
    </div>
  );
}

export default Dashboard;