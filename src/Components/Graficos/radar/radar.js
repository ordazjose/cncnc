import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS, RadialLinearScale, PointElement,
  LineElement, Filler, Tooltip, Legend,
} from "chart.js";
import "./radar.css";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

function RadarChart({ labels = ["A", "B", "C", "D", "E"], valores = [65, 59, 90, 81, 56] }) {
  const data = {
    labels,
    datasets: [{
      label: "Puntaje",
      data: valores,
      backgroundColor: "rgba(47, 128, 255, 0.3)",
      borderColor: "#5aa2ff",
      pointBackgroundColor: "#5aa2ff",
    }],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { color: '#fff', backdropColor: 'transparent' },
        grid: { color: 'rgba(255,255,255,0.2)' },
        angleLines: { color: 'rgba(255,255,255,0.2)' },
        pointLabels: { color: '#fff' },
      },
    },
    plugins: { legend: { labels: { color: '#fff' } } },
  };

  return (
    <div className="radar">
      <Radar data={data} options={options} />
    </div>
  );
}

export default RadarChart;