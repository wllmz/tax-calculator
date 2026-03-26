import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TaxForm } from "@/components/TaxForm"
import { TaxResults } from "@/components/TaxResults"
import { PurchaseSection } from "@/components/PurchaseSection"
import { InfoSection } from "@/components/InfoSection"
import { useTaxCalculator } from "@/hooks/useTaxCalculator"

export default function App() {
  const {
    form,
    updateField,
    addPurchase,
    updatePurchase,
    removePurchase,
    result,
  } = useTaxCalculator()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold tracking-tight">
            Calculateur de Taxes — Auto-Entrepreneur
          </h1>
          <p className="text-muted-foreground mt-1">
            Simulez vos charges sociales, impôts et TVA en tant que
            micro-entrepreneur en France (barèmes 2026).
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="calculator" className="space-y-6">
          <TabsList>
            <TabsTrigger value="calculator">Simulateur</TabsTrigger>
            <TabsTrigger value="info">Informations utiles</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <TaxForm form={form} updateField={updateField} />
                <PurchaseSection
                  achats={form.achats}
                  assujettTVA={result?.assujettTVA ?? false}
                  onAdd={addPurchase}
                  onUpdate={updatePurchase}
                  onRemove={removePurchase}
                />
              </div>

              <div>
                {result ? (
                  <TaxResults
                    result={result}
                    versementLiberatoire={form.versementLiberatoire}
                  />
                ) : (
                  <div className="rounded-lg border p-8 text-center text-muted-foreground">
                    <p className="text-lg font-medium">
                      Entrez votre chiffre d&apos;affaires pour voir le calcul
                    </p>
                    <p className="mt-2 text-sm">
                      Les résultats s&apos;afficheront automatiquement ici.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="info">
            <InfoSection />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            Ce simulateur est fourni à titre indicatif. Les montants calculés
            sont des estimations basées sur les barèmes 2026 connus.
            Consultez un expert-comptable ou l&apos;URSSAF pour des calculs
            officiels.
          </p>
          <p className="mt-1">
            Sources : urssaf.fr, service-public.fr, economie.gouv.fr
          </p>
        </div>
      </footer>
    </div>
  )
}
