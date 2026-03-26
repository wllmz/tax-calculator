/**
 * Constantes fiscales pour les auto-entrepreneurs en France (2026).
 * Sources : urssaf.fr, service-public.fr, economie.gouv.fr
 */

export type ActivityType =
  | "vente"
  | "services_bic"
  | "services_bnc"
  | "liberal_cipav"

export interface ActivityConfig {
  label: string
  description: string
  cotisationsSociales: number
  cotisationsSocialesACRE: number
  versementLiberatoire: number
  cfp: number
  abattementForfaitaire: number
  plafondCA: number
  seuilTVA: number
  seuilTVAMajore: number
}

export const ACTIVITIES: Record<ActivityType, ActivityConfig> = {
  vente: {
    label: "Vente de marchandises",
    description: "Achat/revente, fourniture de logement (BIC)",
    cotisationsSociales: 12.3,
    cotisationsSocialesACRE: 6.2,
    versementLiberatoire: 1.0,
    cfp: 0.1,
    abattementForfaitaire: 71,
    plafondCA: 203_100,
    seuilTVA: 85_000,
    seuilTVAMajore: 93_500,
  },
  services_bic: {
    label: "Prestations de services (BIC)",
    description: "Services commerciaux ou artisanaux",
    cotisationsSociales: 21.2,
    cotisationsSocialesACRE: 10.6,
    versementLiberatoire: 1.7,
    cfp: 0.3,
    abattementForfaitaire: 50,
    plafondCA: 83_600,
    seuilTVA: 37_500,
    seuilTVAMajore: 41_250,
  },
  services_bnc: {
    label: "Prestations de services (BNC)",
    description: "Professions libérales non réglementées",
    cotisationsSociales: 25.6,
    cotisationsSocialesACRE: 12.8,
    versementLiberatoire: 2.2,
    cfp: 0.2,
    abattementForfaitaire: 34,
    plafondCA: 83_600,
    seuilTVA: 37_500,
    seuilTVAMajore: 41_250,
  },
  liberal_cipav: {
    label: "Activités libérales (CIPAV)",
    description: "Professions libérales relevant de la CIPAV",
    cotisationsSociales: 23.2,
    cotisationsSocialesACRE: 11.6,
    versementLiberatoire: 2.2,
    cfp: 0.2,
    abattementForfaitaire: 34,
    plafondCA: 83_600,
    seuilTVA: 37_500,
    seuilTVAMajore: 41_250,
  },
}

/** Plafond de RFR par part pour le versement libératoire (revenus 2024) */
export const PLAFOND_RFR_VERSEMENT_LIBERATOIRE = 29_315

/** Taux de TVA standard en France */
export const TVA_TAUX_NORMAL = 20
export const TVA_TAUX_INTERMEDIAIRE = 10
export const TVA_TAUX_REDUIT = 5.5
export const TVA_TAUX_SUPER_REDUIT = 2.1

/** Barème progressif de l'impôt sur le revenu 2026 (revenus 2025) */
export const TRANCHES_IR = [
  { min: 0, max: 11_497, taux: 0 },
  { min: 11_497, max: 29_315, taux: 11 },
  { min: 29_315, max: 83_823, taux: 30 },
  { min: 83_823, max: 180_294, taux: 41 },
  { min: 180_294, max: Infinity, taux: 45 },
]
