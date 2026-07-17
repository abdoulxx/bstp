import { createContext, useContext, useState } from 'react'
import { plans as seedPlans } from '../data/entreprise.js'

const PricingContext = createContext(null)

export function PricingProvider({ children }) {
  const [plans, setPlans] = useState(seedPlans)

  const updatePlanPrice = (id, price) => setPlans((list) => list.map((p) => (p.id === id ? { ...p, price } : p)))

  return <PricingContext.Provider value={{ plans, updatePlanPrice }}>{children}</PricingContext.Provider>
}

export function usePricing() {
  const ctx = useContext(PricingContext)
  if (!ctx) throw new Error('usePricing must be used within PricingProvider')
  return ctx
}
