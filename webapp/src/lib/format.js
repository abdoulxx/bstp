// Groupe les chiffres par 2 (dizaines). L'indicatif pays reste éditable (+225 par défaut
// pour la Côte d'Ivoire, mais +221 Sénégal, +226 Burkina, etc. sont aussi saisissables) —
// détecté via un "+" ou un "00" international en tête, suivi des 3 chiffres du code pays.
export function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '')
  const hasCode = raw.trim().startsWith('+') || digits.startsWith('00')
  if (digits.startsWith('00')) digits = digits.slice(2)
  if (!hasCode) return (digits.match(/.{1,2}/g) || []).join(' ')
  const code = digits.slice(0, 3)
  const rest = digits.slice(3).match(/.{1,2}/g) || []
  return `+${code}${rest.length ? ' ' + rest.join(' ') : ''}`
}

// Groupe les chiffres par 3 (milliers) pour les montants.
export function formatAmount(raw) {
  const digits = raw.replace(/\D/g, '')
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
