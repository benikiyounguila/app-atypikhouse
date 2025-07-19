import { PropertyCard } from "@/components/properties/PropertyCard"
import { PropertyFilters } from "@/components/properties/PropertyFilters"
import type { Property } from "@/types/property"

interface PropertiesPageProps {
  searchParams: Record<string, string | string[] | undefined>
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  let properties: Property[] = []
  let hasError = false

  try {
    // Utilisation du fetch natif pour SSR avec API_URL
    const url = process.env.API_URL || "http://localhost:3001"
    const params = new URLSearchParams()
    Object.entries(searchParams).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v))
      } else if (value !== undefined) {
        params.append(key, value)
      }
    })
    const apiUrl = `${url}/properties?${params.toString()}`;
    console.log("Fetching properties from:", apiUrl);
    const res = await fetch(apiUrl, { cache: 'no-store' })
    if (!res.ok) throw new Error('Erreur lors du chargement des propriétés')
    properties = await res.json()
  } catch (error) {
    console.error("Erreur lors du chargement des propriétés :", error)
    hasError = true
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/4">
          <PropertyFilters initialFilters={Object.fromEntries(Object.entries(searchParams).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v || ""]))} />
        </aside>

        <main className="lg:w-3/4">
          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">Habitats atypiques disponibles</h1>
            {hasError ? (
              <p className="text-red-600">Erreur lors du chargement des propriétés. Veuillez réessayer plus tard.</p>
            ) : (
              <p className="text-gray-600">
                {properties.length} {properties.length === 1 ? "propriété trouvée" : "propriétés trouvées"}
              </p>
            )}
          </div>

          {!hasError && properties.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-lg font-semibold mb-2">Aucune propriété trouvée</h3>
              <p className="text-gray-600">Essayez de modifier vos critères de recherche</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
