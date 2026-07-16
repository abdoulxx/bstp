import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { pieces } from '../../data/entreprise.js'

const STATE_STYLE = {
  ok: { color: '#3f9540', bg: '#eaf4ea', icon: 'CheckCircle' },
  pending: { color: '#ef7d18', bg: '#fdf1e5', icon: 'CircleNotch' },
  missing: { color: '#9aa1b4', bg: '#f4f5f8', icon: 'FilePdf' },
}

export default function Pieces() {
  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Pièces justificatives</h1>
        <p className="mt-1.5 text-muted text-sm">
          Tous les fichiers déposés sont analysés par antivirus avant transmission à la BSTP-CI.
        </p>
      </div>

      <Card className="p-6.5 text-center mb-4.5" style={{ border: '2px dashed #c8cdda' }}>
        <div className="font-bold text-sm flex items-center justify-center gap-2">
          <Icon name="UploadSimple" size={18} /> Déposer un nouveau document
        </div>
        <div className="text-[12.5px] text-muted mt-1">PDF, JPG, PNG — max 10 Mo</div>
      </Card>

      <Stagger className="flex flex-col gap-2.5">
        {pieces.map((p) => {
          const st = STATE_STYLE[p.state]
          return (
            <StaggerItem key={p.name}>
              <Card className="flex items-center gap-4 px-4.5 py-4">
                <div className="w-11 h-11 rounded-[10px] bg-panel flex items-center justify-center text-[22px] text-muted">
                  <Icon name="FilePdf" size={22} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold">{p.name}</div>
                  <div className="text-xs text-muted mt-0.5 font-mono">{p.file} · {p.size}</div>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ color: st.color, background: st.bg }}
                >
                  <Icon name={st.icon} size={14} /> {p.status}
                </span>
              </Card>
            </StaggerItem>
          )
        })}
      </Stagger>
    </div>
  )
}
