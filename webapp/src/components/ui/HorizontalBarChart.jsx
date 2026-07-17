import { Bar } from 'react-chartjs-2'

export default function HorizontalBarChart({ labels, data, colors, height = 220, emphasisIndex }) {
  return (
    <div style={{ height }}>
      <Bar
        data={{ labels, datasets: [{ data, backgroundColor: colors, borderRadius: 5, maxBarThickness: 22 }] }}
        options={{
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 700, easing: 'easeOutCubic' },
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => ` ${ctx.formattedValue}%` } },
          },
          scales: {
            x: { display: false, beginAtZero: true, max: 100 },
            y: {
              grid: { display: false },
              ticks: {
                font: (ctx) => ({ size: 12.5, weight: ctx.index === emphasisIndex ? '800' : '600' }),
                color: (ctx) => (ctx.index === emphasisIndex ? '#ef7d18' : '#1a2236'),
              },
            },
          },
        }}
      />
    </div>
  )
}
