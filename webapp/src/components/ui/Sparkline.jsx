import { Line } from 'react-chartjs-2'

export default function Sparkline({ data, color = '#3f9540', width = 72, height = 28 }) {
  return (
    <div style={{ width, height }}>
      <Line
        data={{
          labels: data.map((_, i) => i),
          datasets: [{ data, borderColor: color, backgroundColor: color + '22', borderWidth: 2, tension: 0.4, fill: true, pointRadius: 0 }],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 600 },
          plugins: { legend: { display: false }, tooltip: { enabled: false } },
          scales: { x: { display: false }, y: { display: false } },
        }}
      />
    </div>
  )
}
