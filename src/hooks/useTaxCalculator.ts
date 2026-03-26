import { useState, useMemo, useCallback } from "react"
import type { ActivityType } from "@/lib/tax-constants"
import type { PurchaseItem, TaxResult } from "@/lib/tax-calculator"
import { calculateTaxes } from "@/lib/tax-calculator"

export interface TaxFormState {
  chiffreAffaires: string
  activityType: ActivityType
  isACRE: boolean
  versementLiberatoire: boolean
  nbParts: string
  autresRevenus: string
  achats: PurchaseItem[]
}

const initialState: TaxFormState = {
  chiffreAffaires: "",
  activityType: "services_bnc",
  isACRE: false,
  versementLiberatoire: false,
  nbParts: "1",
  autresRevenus: "0",
  achats: [],
}

export function useTaxCalculator() {
  const [form, setForm] = useState<TaxFormState>(initialState)

  const updateField = useCallback(
    <K extends keyof TaxFormState>(field: K, value: TaxFormState[K]) => {
      setForm((prev) => ({ ...prev, [field]: value }))
    },
    []
  )

  const addPurchase = useCallback(() => {
    const newItem: PurchaseItem = {
      id: crypto.randomUUID(),
      label: "",
      montantHT: 0,
      tauxTVA: 20,
    }
    setForm((prev) => ({ ...prev, achats: [...prev.achats, newItem] }))
  }, [])

  const updatePurchase = useCallback(
    (id: string, field: keyof Omit<PurchaseItem, "id">, value: string | number) => {
      setForm((prev) => ({
        ...prev,
        achats: prev.achats.map((a) =>
          a.id === id ? { ...a, [field]: value } : a
        ),
      }))
    },
    []
  )

  const removePurchase = useCallback((id: string) => {
    setForm((prev) => ({
      ...prev,
      achats: prev.achats.filter((a) => a.id !== id),
    }))
  }, [])

  const result: TaxResult | null = useMemo(() => {
    const ca = parseFloat(form.chiffreAffaires)
    if (isNaN(ca) || ca <= 0) return null

    return calculateTaxes({
      chiffreAffaires: ca,
      activityType: form.activityType,
      isACRE: form.isACRE,
      versementLiberatoire: form.versementLiberatoire,
      nbParts: parseFloat(form.nbParts) || 1,
      autresRevenus: parseFloat(form.autresRevenus) || 0,
      achats: form.achats,
    })
  }, [form])

  return {
    form,
    updateField,
    addPurchase,
    updatePurchase,
    removePurchase,
    result,
  }
}
