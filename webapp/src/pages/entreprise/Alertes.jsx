import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { alerts } from '../../data/entreprise.js'

export default function Alertes() {
  return (
    <div>
      <div className="mb-5.5 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Alertes & notifications</h1>
        </div>
        <button className="px-3.5 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer">
          Tout marquer comme lu
        </button>
      </div>
      <Stagger className="flex flex-col gap-2.5 max-w-[760px]">
        {alerts.map((a) => (
          <StaggerItem key={a.title}>
            <Card className={`flex gap-3.5 p-4 ${a.unread ? 'bg-[#fbfcfe]' : 'bg-white'}`}>
              <div
                className="w-10.5 h-10.5 rounded-[10px] shrink-0 flex items-center justify-center text-xl"
                style={{ color: a.color, background: a.bg }}
              >
                <Icon name={a.icon} size={20} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold">{a.title}</div>
                <div className="text-[12.5px] text-muted mt-0.5 leading-relaxed">{a.body}</div>
              </div>
              <span className="text-[11px] text-faint whitespace-nowrap">{a.time}</span>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  )
}
