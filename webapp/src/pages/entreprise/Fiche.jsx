import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { company, ficheReports, ficheRecensement as r } from '../../data/entreprise.js'

const FIELDS = [
  ['Forme juridique', company.forme],
  ['Secteur', company.secteur],
  ['Effectif', company.effectif],
  ['Région', company.region],
  ['Niveau d’adhésion', company.niveau],
  ['Dernière visite', company.derniereVisite],
]

function Field({ label, value }) {
  return (
    <div>
      <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">{label}</div>
      <div className="text-[13px] font-semibold mt-1">{value}</div>
    </div>
  )
}

function MiniTable({ columns, rows }) {
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <div className="grid gap-2 px-3 py-2 bg-panel border-b border-border text-[10.5px] font-bold text-faint uppercase tracking-wide" style={{ gridTemplateColumns: `repeat(${columns.length}, 1fr)` }}>
        {columns.map((c) => <span key={c}>{c}</span>)}
      </div>
      {rows.map((row, i) => (
        <div key={i} className="grid gap-2 px-3 py-2.5 border-b border-[#f0f1f5] last:border-b-0 items-center" style={{ gridTemplateColumns: `repeat(${columns.length}, 1fr)` }}>
          {row.map((cell, j) => <span key={j} className="text-[12.5px]">{cell}</span>)}
        </div>
      ))}
    </div>
  )
}

const SECTIONS = [
  { n: 1, label: "Secteur d'activité", icon: 'Buildings' },
  { n: 2, label: 'Identification & contacts', icon: 'FileText' },
  { n: 3, label: 'Usines', icon: 'MapPin' },
  { n: 4, label: 'Travaux spécialisés', icon: 'FileText' },
  { n: 5, label: 'Sous-traitance', icon: 'Handshake' },
  { n: 6, label: 'Matières premières', icon: 'FileText' },
  { n: 7, label: 'Produits fabriqués & certification', icon: 'CheckCircle' },
  { n: 8, label: 'Références industrielles et commerciales', icon: 'ClipboardText' },
  { n: 9, label: 'Qualification du personnel', icon: 'UsersThree' },
  { n: 10, label: 'Moyens matériels et outillages', icon: 'GearSix' },
]

export default function Fiche() {
  const navigate = useNavigate()
  const [openSection, setOpenSection] = useState(1)

  const toggle = (n) => setOpenSection((cur) => (cur === n ? null : n))

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Ma fiche & mes rapports</h1>
        <p className="mt-1.5 text-muted text-sm">Fiche de recensement BSTP-CI (formulaire N° D 03) telle que soumise à l'inscription.</p>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <div>
          <Card className="p-6 mb-4">
            <div className="flex items-center gap-4 pb-4.5 border-b border-[#f0f1f5] mb-4.5">
              <div
                className="w-14 h-14 rounded-xl text-white flex items-center justify-center font-extrabold text-lg"
                style={{ background: 'linear-gradient(140deg,#1f2a6b,#151d4e)' }}
              >
                IC
              </div>
              <div className="flex-1">
                <div className="text-lg font-extrabold">{company.fullName}</div>
                <div className="text-[12.5px] text-muted font-mono">NCC {company.ncc}</div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-green bg-green-light">
                <Icon name="CheckCircle" size={14} /> Fiche validée
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 gap-x-6">
              {FIELDS.map(([label, value]) => (
                <div key={label}>
                  <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">{label}</div>
                  <div className="text-sm font-semibold mt-1" style={label === "Niveau d’adhésion" ? { color: '#1f2a6b' } : undefined}>
                    {value}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <button
                onClick={() => navigate('/entreprise/correction')}
                className="px-4 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer hover:border-navy"
              >
                Demander une correction
              </button>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="px-5.5 pt-4.5 pb-3.5 border-b border-[#f0f1f5]">
              <h3 className="font-heading text-[15px] font-bold m-0">Détail de la fiche de recensement</h3>
              <p className="text-[12px] text-muted mt-1">Données soumises à l'inscription — modification uniquement via une demande de correction.</p>
            </div>
            {SECTIONS.map((s) => (
              <div key={s.n} className="border-b border-[#f0f1f5] last:border-b-0">
                <button
                  onClick={() => toggle(s.n)}
                  className="w-full flex items-center gap-3 px-5.5 py-3.5 cursor-pointer text-left hover:bg-panel"
                >
                  <span className="w-7 h-7 shrink-0 rounded-lg bg-navy-light text-navy flex items-center justify-center text-[11px] font-bold">
                    {s.n}
                  </span>
                  <span className="flex-1 text-[13.5px] font-bold">{s.label}</span>
                  <Icon name="CaretRight" size={15} color="#9aa1b4" className={`transition-transform duration-200 ${openSection === s.n ? 'rotate-90' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openSection === s.n && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5.5 pb-5">
                        {s.n === 1 && (
                          <div className="grid gap-3.5">
                            <Field label="Activités principales" value={r.secteur.principales} />
                            <Field label="Activités secondaires" value={r.secteur.secondaires} />
                            <Field label="Autres activités" value={r.secteur.autres} />
                          </div>
                        )}
                        {s.n === 2 && (
                          <div className="flex flex-col gap-4.5">
                            <div className="grid grid-cols-2 gap-4 gap-x-6">
                              <Field label="Dénomination" value={r.identification.denomination} />
                              <Field label="Capital social" value={r.identification.capitalSocial} />
                              <Field label="Langue utilisée" value={r.identification.langue} />
                              <Field label="Type" value={r.identification.type} />
                              <Field label="Date de création" value={r.identification.dateCreation} />
                              <Field label="Adresse postale" value={r.identification.adressePostale} />
                              <Field label="Localisation" value={r.identification.localisation} />
                              <Field label="Téléphone" value={r.identification.tel} />
                              <Field label="E-mail" value={r.identification.email} />
                              <Field label="Site web" value={r.identification.siteWeb} />
                              <Field label="CA 2023" value={r.identification.ca2023} />
                              <Field label="CA 2024" value={r.identification.ca2024} />
                              <Field label="CA 2025" value={r.identification.ca2025} />
                              <Field label="Capital investi" value={r.identification.capitalInvesti} />
                            </div>
                            <div className="pt-3.5 border-t border-[#f0f1f5]">
                              <div className="text-[11.5px] font-bold uppercase tracking-wide text-muted mb-2.5">Dirigeant</div>
                              <div className="grid grid-cols-2 gap-4 gap-x-6">
                                <Field label="Nom" value={r.identification.dirigeant.nom} />
                                <Field label="Fonction" value={r.identification.dirigeant.fonction} />
                                <Field label="Cellulaire" value={r.identification.dirigeant.cell} />
                                <Field label="E-mail" value={r.identification.dirigeant.email} />
                              </div>
                            </div>
                            <div className="pt-3.5 border-t border-[#f0f1f5]">
                              <div className="text-[11.5px] font-bold uppercase tracking-wide text-muted mb-2.5">Interlocuteur BSTP</div>
                              <div className="grid grid-cols-2 gap-4 gap-x-6">
                                <Field label="Nom" value={r.identification.interlocuteur.nom} />
                                <Field label="Fonction" value={r.identification.interlocuteur.fonction} />
                                <Field label="Cellulaire" value={r.identification.interlocuteur.cell} />
                                <Field label="E-mail" value={r.identification.interlocuteur.email} />
                              </div>
                            </div>
                          </div>
                        )}
                        {s.n === 3 && (
                          <MiniTable
                            columns={['Nom usine', 'Téléphone', 'Surface totale', 'Surface utilisée', 'Puissance', 'Situation géo.']}
                            rows={r.usines.map((u) => [u.nom, u.tel, u.surfaceTotale, u.surfaceUtilisee, u.puissance, u.situation])}
                          />
                        )}
                        {s.n === 4 && <Field label="Travaux spécialisés" value={r.travauxSpecialises} />}
                        {s.n === 5 && <Field label="Travaux confiés en sous-traitance" value={r.travauxSousTraitance} />}
                        {s.n === 6 && <Field label="Matières premières spéciales travaillées / services" value={r.matieresPremieres} />}
                        {s.n === 7 && (
                          <div className="flex flex-col gap-4">
                            <MiniTable
                              columns={['Nom du produit', 'Qté produite', 'Capacité annuelle', '% export']}
                              rows={r.produits.items.map((p) => [p.nom, p.qte, p.capacite, p.export])}
                            />
                            <div className="grid grid-cols-2 gap-4 gap-x-6">
                              <Field label="Certificat" value={r.produits.certificat} />
                              <Field label="Délivré par" value={r.produits.certificatDelivrePar} />
                              <Field label="Appliqué sur" value={r.produits.certificatApplique} />
                              <Field label="Validité" value={`${r.produits.certificatDebut} → ${r.produits.certificatEcheance}`} />
                              <Field label="Brevets et licences" value={r.produits.brevets} />
                              <Field label="Label de qualité" value={r.produits.labelQualite} />
                            </div>
                          </div>
                        )}
                        {s.n === 8 && (
                          <MiniTable
                            columns={["Donneur d'ordres", 'Nature des travaux', 'Montant', 'Année']}
                            rows={r.references.map((x) => [x.donneur, x.nature, x.montant, x.annee])}
                          />
                        )}
                        {s.n === 9 && (
                          <div className="border border-border rounded-xl overflow-hidden">
                            <div className="grid gap-2 px-3 py-2 bg-panel border-b border-border text-[10.5px] font-bold text-faint uppercase tracking-wide" style={{ gridTemplateColumns: `1.4fr repeat(${r.personnel.years.length}, 1fr)` }}>
                              <span />{r.personnel.years.map((y) => <span key={y}>{y}</span>)}
                            </div>
                            {r.personnel.rows.map((row) => (
                              <div key={row.label} className="grid gap-2 px-3 py-2 border-b border-[#f0f1f5] items-center" style={{ gridTemplateColumns: `1.4fr repeat(${r.personnel.years.length}, 1fr)` }}>
                                <span className="text-[12.5px] font-semibold">{row.label}</span>
                                {r.personnel.years.map((y) => <span key={y} className="text-[12.5px] tabular-nums">{row.values[y]}</span>)}
                              </div>
                            ))}
                            <div className="grid gap-2 px-3 py-2 items-center bg-panel" style={{ gridTemplateColumns: `1.4fr repeat(${r.personnel.years.length}, 1fr)` }}>
                              <span className="text-[12.5px] font-bold">Total</span>
                              {r.personnel.years.map((y) => (
                                <span key={y} className="text-[12.5px] font-bold tabular-nums">
                                  {r.personnel.rows.reduce((sum, row) => sum + row.values[y], 0)}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {s.n === 10 && (
                          <MiniTable
                            columns={['Type / Modèle', 'Caractéristiques', 'Origine', 'Année', 'Nombre', 'État']}
                            rows={r.materiels.map((m) => [m.type, m.caracteristiques, m.origine, m.annee, m.nombre, m.etat])}
                          />
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </Card>
        </div>

        <Card className="p-5.5 self-start">
          <h3 className="font-heading text-[15px] font-bold mb-3.5">Rapports déposés par la BSTP-CI</h3>
          <Stagger className="flex flex-col gap-2.5">
            {ficheReports.map((rep) => (
              <StaggerItem key={rep.title} className="flex items-center gap-3 p-3 border border-border rounded-[10px]">
                <div className="w-9 h-9 rounded-lg bg-panel flex items-center justify-center text-muted">
                  <Icon name="FileText" size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold">{rep.title}</div>
                  <div className="text-[11.5px] text-muted mt-0.5">{rep.date} · {rep.agent} · {rep.size}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold text-white" style={{ background: rep.tagColor }}>
                  {rep.tag}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>
      </div>
    </div>
  )
}
