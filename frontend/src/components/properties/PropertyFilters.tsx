import { PropertyType } from "@/types/property"

export function PropertyFilters({ initialFilters = {} }: { initialFilters?: Record<string, string> }) {
  // Les valeurs initiales sont lues depuis les searchParams (props)
  const filters = {
    type: initialFilters.type || "",
    minPrice: initialFilters.minPrice || "",
    maxPrice: initialFilters.maxPrice || "",
    minGuests: initialFilters.minGuests || "",
    city: initialFilters.city || "",
  }

  const propertyTypes = [
    { value: PropertyType.TREEHOUSE, label: "Cabane dans les arbres" },
    { value: PropertyType.YURT, label: "Yourte" },
    { value: PropertyType.CABIN, label: "Chalet" },
    { value: PropertyType.DOME, label: "Dôme" },
    { value: PropertyType.CONTAINER, label: "Container" },
    { value: PropertyType.CAVE, label: "Grotte" },
    { value: PropertyType.BOAT, label: "Bateau" },
    { value: PropertyType.OTHER, label: "Autre" },
  ]

  return (
    <form
      className="bg-white p-6 rounded-lg shadow-md"
      method="get"
      action="/properties"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Filtres</h3>
        <button
          type="reset"
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Effacer tout
        </button>
      </div>
      <div className="space-y-6">
        {/* Type d'habitat */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Type d'habitat</label>
          <select
            name="type"
            defaultValue={filters.type}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les types</option>
            {propertyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
        {/* Ville */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
          <input
            type="text"
            name="city"
            defaultValue={filters.city}
            placeholder="Rechercher une ville"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Prix par nuit */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Prix par nuit (€)</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              name="minPrice"
              defaultValue={filters.minPrice}
              placeholder="Min"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              name="maxPrice"
              defaultValue={filters.maxPrice}
              placeholder="Max"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        {/* Nombre de voyageurs minimum */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de voyageurs minimum</label>
          <select
            name="minGuests"
            defaultValue={filters.minGuests}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Peu importe</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "voyageur" : "voyageurs"}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-6">
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md"
        >
          Appliquer les filtres
        </button>
      </div>
    </form>
  )
}
