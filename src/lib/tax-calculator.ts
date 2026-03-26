import type { ActivityType } from "./tax-constants"
import { ACTIVITIES, TRANCHES_IR } from "./tax-constants"

export interface TaxInput {
  chiffreAffaires: number
  activityType: ActivityType
  isACRE: boolean
  versementLiberatoire: boolean
  nbParts: number
  autresRevenus: number
  achats: PurchaseItem[]
}

export interface PurchaseItem {
  id: string
  label: string
  montantHT: number
  tauxTVA: number
}

export interface TaxResult {
  chiffreAffaires: number
  cotisationsSociales: number
  tauxCotisations: number
  cfp: number
  totalChargesSociales: number
  revenuApresCharges: number

  // Impôt sur le revenu
  revenuImposable: number
  abattementForfaitaire: number
  montantAbattement: number
  impotRevenu: number
  tauxMoyenIR: number

  // Versement libératoire
  versementLiberatoire: number

  // TVA
  assujettTVA: boolean
  seuilTVA: number
  seuilTVAMajore: number

  // Récupération TVA sur achats
  totalAchatsHT: number
  totalTVARecuperable: number

  // Totaux
  totalTaxes: number
  revenuNet: number
  tauxPrelevementGlobal: number

  // Plafond
  plafondCA: number
  depassePlafond: boolean

  // Détail par mois
  revenuNetMensuel: number
}

export function calculateTaxes(input: TaxInput): TaxResult {
  const config = ACTIVITIES[input.activityType]
  const ca = input.chiffreAffaires

  // Cotisations sociales
  const tauxCotisations = input.isACRE
    ? config.cotisationsSocialesACRE
    : config.cotisationsSociales
  const cotisationsSociales = ca * (tauxCotisations / 100)

  // Contribution à la formation professionnelle
  const cfp = ca * (config.cfp / 100)

  const totalChargesSociales = cotisationsSociales + cfp
  const revenuApresCharges = ca - totalChargesSociales

  // Abattement forfaitaire
  const abattementForfaitaire = config.abattementForfaitaire
  const montantAbattement = ca * (abattementForfaitaire / 100)
  const revenuImposable = ca - montantAbattement

  // Impôt sur le revenu ou versement libératoire
  let impotRevenu = 0
  let versementLiberatoire = 0
  let tauxMoyenIR = 0

  if (input.versementLiberatoire) {
    versementLiberatoire = ca * (config.versementLiberatoire / 100)
  } else {
    const revenuFiscalTotal = revenuImposable + input.autresRevenus
    const revenuParPart = revenuFiscalTotal / input.nbParts
    const impotParPart = calculateIR(revenuParPart)
    const impotTotal = impotParPart * input.nbParts

    // Proportion de l'impôt attribuable au revenu auto-entrepreneur
    if (revenuFiscalTotal > 0) {
      impotRevenu = impotTotal * (revenuImposable / revenuFiscalTotal)
    }
    tauxMoyenIR = ca > 0 ? (impotRevenu / ca) * 100 : 0
  }

  // TVA
  const assujettTVA = ca > config.seuilTVA
  const totalAchatsHT = input.achats.reduce((sum, a) => sum + a.montantHT, 0)
  const totalTVARecuperable = assujettTVA
    ? input.achats.reduce(
        (sum, a) => sum + a.montantHT * (a.tauxTVA / 100),
        0
      )
    : 0

  // Total des taxes
  const totalTaxes =
    totalChargesSociales +
    (input.versementLiberatoire ? versementLiberatoire : impotRevenu)
  const revenuNet = ca - totalTaxes - totalAchatsHT + totalTVARecuperable
  const tauxPrelevementGlobal = ca > 0 ? (totalTaxes / ca) * 100 : 0

  return {
    chiffreAffaires: ca,
    cotisationsSociales,
    tauxCotisations,
    cfp,
    totalChargesSociales,
    revenuApresCharges,
    revenuImposable,
    abattementForfaitaire,
    montantAbattement,
    impotRevenu,
    tauxMoyenIR,
    versementLiberatoire,
    assujettTVA,
    seuilTVA: config.seuilTVA,
    seuilTVAMajore: config.seuilTVAMajore,
    totalAchatsHT,
    totalTVARecuperable,
    totalTaxes,
    revenuNet,
    tauxPrelevementGlobal,
    plafondCA: config.plafondCA,
    depassePlafond: ca > config.plafondCA,
    revenuNetMensuel: revenuNet / 12,
  }
}

function calculateIR(revenuParPart: number): number {
  let impot = 0
  for (const tranche of TRANCHES_IR) {
    if (revenuParPart <= tranche.min) break
    const base = Math.min(revenuParPart, tranche.max) - tranche.min
    impot += base * (tranche.taux / 100)
  }
  return impot
}
