import { Bar } from 'react-chartjs-2'

export default function BarChart({ labels, data, color = '#1f2a6b', height = 180, secondData, secondColor = '#c0392b', secondLabel }) {
  const datasets = [{ label: 'Validées', data, backgroundColor: color, borderRadius: 4, maxBarThickness: 28 }]
  if (secondData) {
    datasets.push({ label: secondLabel, data: secondData, backgroundColor: secondColor, borderRadius: 4, maxBarThickness: 28 })
  }
  return (
    <div style={{ height }}>
      <Bar
        data={{ labels, datasets }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 700, easing: 'easeOutCubic' },
          plugins: { legend: { display: !!secondData, position: 'top', align: 'end', labels: { boxWidth: 10, font: { size: 11.5 } } }, tooltip: { enabled: true } },
          scales: { x: { grid: { display: false } }, y: { display: false, beginAtZero: true } },
        }}
      />
    </div>
  )
}
