import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { ReactNode } from "react"
import { ACTIVITIES } from "@/lib/tax-constants"
import type { ActivityType } from "@/lib/tax-constants"
import type { TaxFormState } from "@/hooks/useTaxCalculator"

interface TaxFormProps {
  form: TaxFormState
  updateField: <K extends keyof TaxFormState>(
    field: K,
    value: TaxFormState[K]
  ) => void
}

function InfoTooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger className="cursor-pointer underline decoration-dotted text-sm font-medium">
        {label}
      </TooltipTrigger>
      <TooltipContent className="max-w-xs">
        {children}
      </TooltipContent>
    </Tooltip>
  )
}

export function TaxForm({ form, updateField }: TaxFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Informations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Type d'activité */}
        <div className="space-y-2">
          <Label htmlFor="activity">Type d&apos;activité</Label>
          <Select
            value={form.activityType}
            onValueChange={(v) => {
              if (v) updateField("activityType", v as ActivityType)
            }}
          >
            <SelectTrigger id="activity" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(ACTIVITIES).map(([key, config]) => (
                <SelectItem key={key} value={key}>
                  {config.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">
            {ACTIVITIES[form.activityType].description}
          </p>
        </div>

        {/* Chiffre d'affaires */}
        <div className="space-y-2">
          <Label htmlFor="ca">Chiffre d&apos;affaires annuel (HT)</Label>
          <div className="relative">
            <Input
              id="ca"
              type="number"
              min="0"
              step="100"
              placeholder="Ex: 50000"
              value={form.chiffreAffaires}
              onChange={(e) => updateField("chiffreAffaires", e.target.value)}
              className="pr-8"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
              €
            </span>
          </div>
        </div>

        {/* ACRE */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <InfoTooltip label="Bénéficiaire de l'ACRE">
              <p>
                L&apos;ACRE offre 50% de réduction sur les cotisations
                sociales pendant les 4 premiers trimestres d&apos;activité.
                À partir du 1er juillet 2026, la réduction passe à 25%.
              </p>
            </InfoTooltip>
            <p className="text-sm text-muted-foreground">
              -50% sur les cotisations sociales
            </p>
          </div>
          <Switch
            id="acre"
            checked={form.isACRE}
            onCheckedChange={(v) => updateField("isACRE", v)}
          />
        </div>

        {/* Versement libératoire */}
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <InfoTooltip label="Versement libératoire de l'IR">
              <p>
                Paiement forfaitaire de l&apos;impôt sur le revenu en même
                temps que les cotisations sociales. Éligible si votre RFR
                N-2 ne dépasse pas 29 315 € par part de quotient familial.
              </p>
            </InfoTooltip>
            <p className="text-sm text-muted-foreground">
              Impôt forfaitaire sur le CA
            </p>
          </div>
          <Switch
            id="vl"
            checked={form.versementLiberatoire}
            onCheckedChange={(v) => updateField("versementLiberatoire", v)}
          />
        </div>

        {/* Situation fiscale (si pas de VL) */}
        {!form.versementLiberatoire && (
          <div className="space-y-4 rounded-lg border p-4 bg-muted/30">
            <p className="text-sm font-medium text-muted-foreground">
              Situation fiscale (pour estimer l&apos;IR)
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="parts">Parts fiscales</Label>
                <Input
                  id="parts"
                  type="number"
                  min="1"
                  step="0.5"
                  value={form.nbParts}
                  onChange={(e) => updateField("nbParts", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="autres">Autres revenus (€)</Label>
                <Input
                  id="autres"
                  type="number"
                  min="0"
                  step="1000"
                  value={form.autresRevenus}
                  onChange={(e) =>
                    updateField("autresRevenus", e.target.value)
                  }
                />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
