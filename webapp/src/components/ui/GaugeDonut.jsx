import { Doughnut } from 'react-chartjs-2'

export default function GaugeDonut({ pct, color = '#3f9540', track = '#eef0f5', size = 128, thickness = '78%', label }) {
  return (
    <div style={{ width: size, height: size, position: 'relative' }} className="shrink-0">
      <Doughnut
        data={{ datasets: [{ data: [pct, 100 - pct], backgroundColor: [color, track], borderWidth: 0 }] }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout: thickness,
          circumference: 360,
          animation: { duration: 800, easing: 'easeOutCubic' },
          plugins: { legend: { display: false }, tooltip: { enabled: false } },
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="font-heading text-xl font-extrabold tracking-tight tabular-nums">{pct}%</div>
        {label && <div className="text-[10px] text-muted mt-0.5">{label}</div>}
      </div>
    </div>
  )
}
