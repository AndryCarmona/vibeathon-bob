import { useState, useEffect } from 'react'

const KEY = 'atena_plans'

export function usePlans() {
  const [plans, setPlans] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(plans))
  }, [plans])

  function addPlan(plan) {
    setPlans((prev) => [plan, ...prev])
  }

  function toggleSession(planId, sessionId) {
    setPlans((prev) =>
      prev.map((p) => {
        if (p.id !== planId) return p
        const done = new Set(p.doneSessions || [])
        if (done.has(sessionId)) {
          done.delete(sessionId)
        } else {
          done.add(sessionId)
        }
        return { ...p, doneSessions: [...done] }
      })
    )
  }

  function deletePlan(planId) {
    setPlans((prev) => prev.filter((p) => p.id !== planId))
  }

  return { plans, addPlan, toggleSession, deletePlan }
}
