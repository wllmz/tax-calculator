import { Button } from "@/components/ui/button"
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
import type { PurchaseItem } from "@/lib/tax-calculator"
import {
  TVA_TAUX_NORMAL,
  TVA_TAUX_INTERMEDIAIRE,
  TVA_TAUX_REDUIT,
  TVA_TAUX_SUPER_REDUIT,
} from "@/lib/tax-constants"
import { formatCurrency } from "@/lib/formatters"

const TVA_OPTIONS = [
  { value: TVA_TAUX_NORMAL, label: "20% (normal)" },
  { value: TVA_TAUX_INTERMEDIAIRE, label: "10% (intermédiaire)" },
  { value: TVA_TAUX_REDUIT, label: "5,5% (réduit)" },
  { value: TVA_TAUX_SUPER_REDUIT, label: "2,1% (super réduit)" },
]

interface PurchaseSectionProps {
  achats: PurchaseItem[]
  assujettTVA: boolean
  onAdd: () => void
  onUpdate: (
    id: string,
    field: keyof Omit<PurchaseItem, "id">,
    value: string | number
  ) => void
  onRemove: (id: string) => void
}

export function PurchaseSection({
  achats,
  assujettTVA,
  onAdd,
  onUpdate,
  onRemove,
}: PurchaseSectionProps) {
  const totalHT = achats.reduce((s, a) => s + a.montantHT, 0)
  const totalTVA = achats.reduce(
    (s, a) => s + a.montantHT * (a.tauxTVA / 100),
    0
  )

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl">Achats professionnels</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {assujettTVA
              ? "Vous êtes assujetti à la TVA : la TVA sur vos achats est récupérable."
              : "Vous êtes en franchise de TVA : la TVA sur vos achats n'est pas récupérable."}
          </p>
        </div>
        <Button onClick={onAdd} size="sm">
          + Ajouter
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {achats.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            Aucun achat enregistré. Cliquez sur &quot;+ Ajouter&quot; pour
            déclarer un achat professionnel.
          </p>
        )}

        {achats.map((achat) => (
          <div
            key={achat.id}
            className="grid grid-cols-[1fr_120px_140px_auto] gap-3 items-end"
          >
            <div className="space-y-1">
              <Label className="text-xs">Description</Label>
              <Input
                placeholder="Ex: Ordinateur portable"
                value={achat.label}
                onChange={(e) => onUpdate(achat.id, "label", e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Montant HT</Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                placeholder="0"
                value={achat.montantHT || ""}
                onChange={(e) =>
                  onUpdate(
                    achat.id,
                    "montantHT",
                    parseFloat(e.target.value) || 0
                  )
                }
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Taux TVA</Label>
              <Select
                value={String(achat.tauxTVA)}
                onValueChange={(v) =>
                  onUpdate(achat.id, "tauxTVA", parseFloat(v ?? "20"))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TVA_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={String(opt.value)}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive"
              onClick={() => onRemove(achat.id)}
            >
              Supprimer
            </Button>
          </div>
        ))}

        {achats.length > 0 && (
          <div className="flex justify-end gap-6 pt-2 border-t text-sm">
            <span>
              Total HT : <strong>{formatCurrency(totalHT)}</strong>
            </span>
            {assujettTVA && (
              <span>
                TVA récupérable :{" "}
                <strong className="text-green-600">
                  {formatCurrency(totalTVA)}
                </strong>
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
