import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { TaxResult } from "@/lib/tax-calculator"
import { formatCurrency, formatPercent } from "@/lib/formatters"

interface TaxResultsProps {
  result: TaxResult
  versementLiberatoire: boolean
}

function ResultLine({
  label,
  value,
  detail,
  variant = "default",
}: {
  label: string
  value: string
  detail?: string
  variant?: "default" | "accent" | "muted"
}) {
  return (
    <div
      className={`flex justify-between items-baseline py-1.5 ${
        variant === "accent"
          ? "font-semibold text-lg"
          : variant === "muted"
            ? "text-muted-foreground text-sm"
            : ""
      }`}
    >
      <span>
        {label}
        {detail && (
          <span className="text-muted-foreground text-xs ml-1.5">
            ({detail})
          </span>
        )}
      </span>
      <span className="tabular-nums">{value}</span>
    </div>
  )
}

export function TaxResults({ result, versementLiberatoire }: TaxResultsProps) {
  return (
    <div className="space-y-4">
      {/* Alertes */}
      {result.depassePlafond && (
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="pt-4">
            <p className="text-destructive font-medium">
              Attention : votre CA dépasse le plafond de{" "}
              {formatCurrency(result.plafondCA)}. Vous risquez de perdre le
              statut d&apos;auto-entrepreneur si ce dépassement se reproduit
              deux années consécutives.
            </p>
          </CardContent>
        </Card>
      )}

      {result.assujettTVA && (
        <Card className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20">
          <CardContent className="pt-4">
            <p className="text-yellow-800 dark:text-yellow-200 font-medium">
              Votre CA dépasse le seuil de franchise TVA (
              {formatCurrency(result.seuilTVA)}). Vous devez facturer et
              déclarer la TVA.
              {result.chiffreAffaires > result.seuilTVAMajore && (
                <span>
                  {" "}
                  Dépassement du seuil majoré (
                  {formatCurrency(result.seuilTVAMajore)}) : la TVA s&apos;applique
                  immédiatement.
                </span>
              )}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Résumé principal */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-3">
            Résumé
            <Badge variant="secondary">
              {formatPercent(result.tauxPrelevementGlobal)} de charges
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResultLine
            label="Chiffre d'affaires"
            value={formatCurrency(result.chiffreAffaires)}
          />
          <Separator className="my-1" />

          <ResultLine
            label="Cotisations sociales"
            value={`- ${formatCurrency(result.cotisationsSociales)}`}
            detail={formatPercent(result.tauxCotisations)}
          />
          <ResultLine
            label="Formation professionnelle (CFP)"
            value={`- ${formatCurrency(result.cfp)}`}
            variant="muted"
          />

          {versementLiberatoire ? (
            <ResultLine
              label="Versement libératoire IR"
              value={`- ${formatCurrency(result.versementLiberatoire)}`}
            />
          ) : (
            <>
              <Separator className="my-1" />
              <ResultLine
                label="Revenu imposable"
                value={formatCurrency(result.revenuImposable)}
                detail={`abattement ${result.abattementForfaitaire}%`}
                variant="muted"
              />
              <ResultLine
                label="Impôt sur le revenu (estimé)"
                value={`- ${formatCurrency(result.impotRevenu)}`}
                detail={`taux moyen ~${result.tauxMoyenIR.toFixed(1)}%`}
              />
            </>
          )}

          {result.totalAchatsHT > 0 && (
            <>
              <Separator className="my-1" />
              <ResultLine
                label="Achats professionnels"
                value={`- ${formatCurrency(result.totalAchatsHT)}`}
              />
              {result.totalTVARecuperable > 0 && (
                <ResultLine
                  label="TVA récupérée sur achats"
                  value={`+ ${formatCurrency(result.totalTVARecuperable)}`}
                  variant="muted"
                />
              )}
            </>
          )}

          <Separator className="my-2" />
          <ResultLine
            label="Revenu net estimé (annuel)"
            value={formatCurrency(result.revenuNet)}
            variant="accent"
          />
          <ResultLine
            label="Revenu net estimé (mensuel)"
            value={formatCurrency(result.revenuNetMensuel)}
            variant="muted"
          />
        </CardContent>
      </Card>

      {/* Détail des charges */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Détail des charges</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="grid grid-cols-2 gap-y-2">
            <span className="text-muted-foreground">
              Cotisations sociales
            </span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.cotisationsSociales)}
            </span>

            <span className="text-muted-foreground">
              Formation professionnelle
            </span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.cfp)}
            </span>

            {versementLiberatoire ? (
              <>
                <span className="text-muted-foreground">
                  Versement libératoire IR
                </span>
                <span className="text-right tabular-nums">
                  {formatCurrency(result.versementLiberatoire)}
                </span>
              </>
            ) : (
              <>
                <span className="text-muted-foreground">
                  Impôt sur le revenu
                </span>
                <span className="text-right tabular-nums">
                  {formatCurrency(result.impotRevenu)}
                </span>
              </>
            )}

            <Separator className="col-span-2 my-1" />

            <span className="font-medium">Total des prélèvements</span>
            <span className="text-right font-medium tabular-nums">
              {formatCurrency(result.totalTaxes)}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Info TVA */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            TVA
            <Badge variant={result.assujettTVA ? "destructive" : "secondary"}>
              {result.assujettTVA ? "Assujetti" : "Franchise en base"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <div className="grid grid-cols-2 gap-y-2">
            <span className="text-muted-foreground">Seuil de franchise</span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.seuilTVA)}
            </span>
            <span className="text-muted-foreground">Seuil majoré</span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.seuilTVAMajore)}
            </span>
            <span className="text-muted-foreground">Votre CA</span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.chiffreAffaires)}
            </span>
          </div>
          {!result.assujettTVA && (
            <p className="text-muted-foreground mt-2">
              Vous bénéficiez de la franchise en base de TVA. Vos factures
              doivent porter la mention : &quot;TVA non applicable, article
              293 B du CGI&quot;.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Plafonds */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Plafonds 2026</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <div className="grid grid-cols-2 gap-y-2">
            <span className="text-muted-foreground">Plafond CA annuel</span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.plafondCA)}
            </span>
            <span className="text-muted-foreground">Votre CA</span>
            <span className="text-right tabular-nums">
              {formatCurrency(result.chiffreAffaires)}
            </span>
            <span className="text-muted-foreground">Marge restante</span>
            <span
              className={`text-right tabular-nums ${
                result.depassePlafond ? "text-destructive" : "text-green-600"
              }`}
            >
              {formatCurrency(result.plafondCA - result.chiffreAffaires)}
            </span>
          </div>
          <p className="text-muted-foreground mt-2">
            Si vous dépassez ce plafond deux années consécutives, vous basculez
            au régime réel d&apos;imposition au 1er janvier de l&apos;année
            suivante.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
