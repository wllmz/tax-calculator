import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function InfoSection() {
  return (
    <div className="space-y-6 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Cotisations sociales 2026</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4">Activité</th>
                  <th className="text-right py-2 px-4">Taux normal</th>
                  <th className="text-right py-2 pl-4">Taux ACRE</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4">Vente de marchandises (BIC)</td>
                  <td className="text-right py-2 px-4">12,3 %</td>
                  <td className="text-right py-2 pl-4">6,2 %</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4">
                    Prestations de services (BIC)
                  </td>
                  <td className="text-right py-2 px-4">21,2 %</td>
                  <td className="text-right py-2 pl-4">10,6 %</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4">
                    Prestations de services (BNC)
                  </td>
                  <td className="text-right py-2 px-4">25,6 %</td>
                  <td className="text-right py-2 pl-4">12,8 %</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">
                    Activités libérales (CIPAV)
                  </td>
                  <td className="text-right py-2 px-4">23,2 %</td>
                  <td className="text-right py-2 pl-4">11,6 %</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Versement libératoire de l&apos;IR</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            Option permettant de payer l&apos;impôt sur le revenu en même
            temps que les cotisations sociales, sous forme d&apos;un
            pourcentage du chiffre d&apos;affaires.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4">Activité</th>
                  <th className="text-right py-2 pl-4">Taux</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4">Vente de marchandises</td>
                  <td className="text-right py-2 pl-4">1,0 %</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4">Services commerciaux (BIC)</td>
                  <td className="text-right py-2 pl-4">1,7 %</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Activités libérales (BNC)</td>
                  <td className="text-right py-2 pl-4">2,2 %</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Separator />
          <p className="text-muted-foreground">
            <strong>Condition :</strong> le revenu fiscal de référence N-2 de
            votre foyer ne doit pas dépasser 29 315 € par part de quotient
            familial.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seuils de TVA (franchise en base)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4">Activité</th>
                  <th className="text-right py-2 px-4">Seuil standard</th>
                  <th className="text-right py-2 pl-4">Seuil majoré</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4">Vente de marchandises</td>
                  <td className="text-right py-2 px-4">85 000 €</td>
                  <td className="text-right py-2 pl-4">93 500 €</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Prestations de services</td>
                  <td className="text-right py-2 px-4">37 500 €</td>
                  <td className="text-right py-2 pl-4">41 250 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Separator />
          <p className="text-muted-foreground">
            En dessous du seuil standard, vous êtes en franchise de TVA.
            Au-delà du seuil majoré, la TVA s&apos;applique immédiatement.
            Entre les deux seuils, la TVA s&apos;applique l&apos;année
            suivante.
          </p>
          <p className="text-muted-foreground">
            En franchise de TVA, vos factures doivent mentionner :{" "}
            <em>&quot;TVA non applicable, article 293 B du CGI&quot;</em>.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Plafonds de chiffre d&apos;affaires 2026</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4">Activité</th>
                  <th className="text-right py-2 pl-4">Plafond annuel</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4">Vente de marchandises (BIC)</td>
                  <td className="text-right py-2 pl-4">203 100 €</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Prestations de services</td>
                  <td className="text-right py-2 pl-4">83 600 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <Separator />
          <p className="text-muted-foreground">
            En cas de dépassement deux années consécutives, vous basculez au
            régime réel d&apos;imposition au 1er janvier de l&apos;année
            suivante.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ACRE — Aide à la Création d&apos;Entreprise</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            L&apos;ACRE offre une <strong>exonération de 50%</strong> sur les
            cotisations sociales pendant les 4 premiers trimestres civils
            d&apos;activité.
          </p>
          <p className="text-muted-foreground">
            <strong>Important :</strong> à partir du 1er juillet 2026, la
            réduction passera de 50% à 25%.
          </p>
          <p className="text-muted-foreground">
            La demande doit être faite auprès de l&apos;URSSAF dans les 60
            jours suivant le début d&apos;activité. Pour maximiser l&apos;ACRE,
            démarrez votre activité en début de trimestre (janvier, avril,
            juillet, octobre).
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            Contribution à la Formation Professionnelle (CFP)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4">Activité</th>
                  <th className="text-right py-2 pl-4">Taux CFP</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4">Activités commerciales</td>
                  <td className="text-right py-2 pl-4">0,1 %</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 pr-4">Activités artisanales</td>
                  <td className="text-right py-2 pl-4">0,3 %</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4">Activités libérales</td>
                  <td className="text-right py-2 pl-4">0,2 %</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground">
            Cette contribution donne accès au Compte Personnel de Formation
            (CPF).
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            CFE — Cotisation Foncière des Entreprises
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            Taxe locale due par toutes les entreprises, calculée sur la valeur
            locative des biens utilisés pour l&apos;activité.
          </p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>
              <strong>Exonération la 1re année</strong> d&apos;activité
              (quelle que soit la date de création).
            </li>
            <li>
              <strong>Exonération si CA &lt; 5 000 €</strong> (exonération de
              la cotisation minimum).
            </li>
            <li>
              Le montant varie selon la commune (entre ~250 € et ~7 769 €
              selon le CA).
            </li>
            <li>
              Paiement au <strong>15 décembre</strong> de chaque année.
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
