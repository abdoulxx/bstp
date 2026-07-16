import { Bar } from 'react-chartjs-2'

export default function BarChart({ labels, data, color = '#1f2a6b', height = 180 }) {
  return (
    <div style={{ height }}>
      <Bar
        data={{ labels, datasets: [{ data, backgroundColor: color, borderRadius: 4, maxBarThickness: 28 }] }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 700, easing: 'easeOutCubic' },
          plugins: { legend: { display: false }, tooltip: { enabled: true } },
          scales: { x: { grid: { display: false } }, y: { display: false, beginAtZero: true } },
        }}
      />
    </div>
  )
}
