import { Radar } from 'react-chartjs-2'

export default function RadarChart({ labels, data, color = '#1f2a6b', height = 220 }) {
  return (
    <div style={{ height }}>
      <Radar
        data={{
          labels,
          datasets: [{
            data,
            borderColor: color,
            backgroundColor: color + '26',
            borderWidth: 2,
            pointBackgroundColor: color,
            pointRadius: 3,
          }],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 800, easing: 'easeOutCubic' },
          plugins: { legend: { display: false }, tooltip: { enabled: true } },
          scales: {
            r: {
              min: 0,
              max: 100,
              ticks: { display: false, stepSize: 25 },
              grid: { color: '#e7e9f0' },
              angleLines: { color: '#e7e9f0' },
              pointLabels: { font: { size: 11.5, weight: '600' }, color: '#4a5266' },
            },
          },
        }}
      />
    </div>
  )
}
