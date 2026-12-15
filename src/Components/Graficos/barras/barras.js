import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend,
} from "chart.js";
import "./barras.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Barras({ labels = ["Ene", "Feb", "Mar", "Abr"], valores = [12, 19, 8, 15] }) {
  const data = {
    labels,
    datasets: [{
      label: "Ventas",
      data: valores,
      backgroundColor: "#2f80ff",
      borderRadius: 8,
    }],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.08)' } },
      y: { ticks: { color: '#fff' }, grid: { color: 'rgba(255,255,255,0.08)' } },
    },
    plugins: { legend: { labels: { color: '#fff' } } },
  };

  return (
    <div className="barras">
      <Bar data={data} options={options} />
    </div>
  );
}

export default Barras;