import { Doughnut } from 'react-chartjs-2'

export default function DonutChart({ labels, data, colors, height = 160, cutout = '70%', centerValue, centerLabel }) {
  return (
    <div style={{ height, position: 'relative' }}>
      <Doughnut
        data={{ labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0, hoverOffset: 6 }] }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout,
          animation: { duration: 700, easing: 'easeOutCubic' },
          plugins: {
            legend: { display: false },
            tooltip: { enabled: true, callbacks: { label: (ctx) => ` ${ctx.label} : ${ctx.formattedValue}` } },
          },
        }}
      />
      {(centerValue !== undefined || centerLabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {centerValue !== undefined && (
            <div className="font-heading text-xl font-extrabold tracking-tight tabular-nums">{centerValue}</div>
          )}
          {centerLabel && <div className="text-[10.5px] text-muted mt-0.5 text-center px-2">{centerLabel}</div>}
        </div>
      )}
    </div>
  )
}
