import { useRef, useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { pieces as seedPieces } from '../../data/entreprise.js'

const STATE_STYLE = {
  ok: { color: '#3f9540', bg: '#eaf4ea', icon: 'CheckCircle' },
  pending: { color: '#ef7d18', bg: '#fdf1e5', icon: 'CircleNotch' },
  missing: { color: '#9aa1b4', bg: '#f4f5f8', icon: 'FilePdf' },
  uploading: { color: '#1f2a6b', bg: '#eef1fb', icon: 'UploadSimple' },
  infected: { color: '#c0392b', bg: '#fbecea', icon: 'Warning' },
}

const formatSize = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} Mo`

export default function Pieces() {
  const [pieces, setPieces] = useState(seedPieces.map((p, i) => ({ ...p, id: `seed-${i}` })))
  const inputRef = useRef(null)

  const removePiece = (id) => setPieces((list) => list.filter((p) => p.id !== id))

  const scan = (id) => {
    setPieces((list) => list.map((p) => (p.id === id ? { ...p, state: 'pending', status: 'Analyse antivirus…' } : p)))
    setTimeout(() => {
      const infected = Math.random() < 0.12
      setPieces((list) => list.map((p) => (p.id === id
        ? infected
          ? { ...p, state: 'infected', status: 'Menace détectée — fichier rejeté' }
          : { ...p, state: 'ok', status: 'Analysé — sain' }
        : p)))
    }, 1600)
  }

  const upload = (id) => {
    let progress = 0
    const tick = setInterval(() => {
      progress += 20 + Math.round(Math.random() * 10)
      if (progress >= 100) {
        clearInterval(tick)
        setPieces((list) => list.map((p) => (p.id === id ? { ...p, progress: 100 } : p)))
        scan(id)
      } else {
        setPieces((list) => list.map((p) => (p.id === id ? { ...p, progress } : p)))
      }
    }, 220)
  }

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || [])
    files.forEach((file) => {
      const id = `up-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setPieces((list) => [
        { id, name: file.name, file: file.name, size: formatSize(file.size), status: 'Envoi en cours…', state: 'uploading', progress: 0 },
        ...list,
      ])
      upload(id)
    })
    e.target.value = ''
  }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Pièces justificatives</h1>
        <p className="mt-1.5 text-muted text-sm">
          Tous les fichiers déposés sont analysés par antivirus avant transmission à la BSTP-CI.
        </p>
      </div>

      <input ref={inputRef} type="file" multiple className="hidden" onChange={handleFiles} accept=".pdf,.jpg,.jpeg,.png" />
      <Card
        onClick={() => inputRef.current?.click()}
        className="p-6.5 text-center mb-4.5 cursor-pointer hover:bg-panel"
        style={{ border: '2px dashed #c8cdda' }}
      >
        <div className="font-bold text-sm flex items-center justify-center gap-2">
          <Icon name="UploadSimple" size={18} /> Déposer un nouveau document
        </div>
        <div className="text-[12.5px] text-muted mt-1">PDF, JPG, PNG — max 10 Mo</div>
      </Card>

      <Stagger className="flex flex-col gap-2.5">
        {pieces.map((p) => {
          const st = STATE_STYLE[p.state]
          const busy = p.state === 'uploading' || p.state === 'pending'
          return (
            <StaggerItem key={p.id}>
              <Card className="flex items-center gap-4 px-4.5 py-4">
                <div className="w-11 h-11 shrink-0 rounded-[10px] bg-panel flex items-center justify-center text-[22px] text-muted">
                  <Icon name="FilePdf" size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold truncate">{p.name}</div>
                  <div className="text-xs text-muted mt-0.5 font-mono truncate">{p.file} · {p.size}</div>
                  {p.state === 'uploading' && (
                    <div className="mt-2 max-w-[220px]">
                      <ProgressBar pct={Math.min(p.progress, 100)} height={5} color="#1f2a6b" />
                    </div>
                  )}
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0"
                  style={{ color: st.color, background: st.bg }}
                >
                  <Icon name={st.icon} size={14} className={busy ? 'animate-spin' : ''} /> {p.status}
                </span>
                {p.state === 'infected' && (
                  <button
                    onClick={() => removePiece(p.id)}
                    className="shrink-0 px-3 py-1.5 border border-[#d6dae6] bg-white rounded-lg font-semibold text-[12px] cursor-pointer hover:border-red hover:text-red"
                  >
                    Supprimer
                  </button>
                )}
              </Card>
            </StaggerItem>
          )
        })}
      </Stagger>
    </div>
  )
}
