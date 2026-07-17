import { Line } from 'react-chartjs-2'

export default function AreaChart({ labels, data, color = '#1f2a6b', height = 220 }) {
  return (
    <div style={{ height }}>
      <Line
        data={{
          labels,
          datasets: [{
            data,
            borderColor: color,
            backgroundColor: color + '1a',
            borderWidth: 2.5,
            tension: 0.35,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: color,
            pointBorderColor: '#fff',
            pointBorderWidth: 1.5,
          }],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 800, easing: 'easeOutCubic' },
          plugins: { legend: { display: false }, tooltip: { enabled: true } },
          scales: {
            x: { grid: { display: false }, ticks: { font: { size: 11.5 }, color: '#9aa1b4' } },
            y: { grid: { color: '#f0f1f5' }, ticks: { font: { size: 11.5 }, color: '#9aa1b4' } },
          },
        }}
      />
    </div>
  )
}
