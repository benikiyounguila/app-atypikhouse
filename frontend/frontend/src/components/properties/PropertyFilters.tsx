import { useState } from "react"
import { PropertyType } from "/types/property"

interface PropertyFiltersProps {
  onFiltersChange: (filters: any) => void
}

export function PropertyFilters({ onFiltersChange }: PropertyFiltersProps) {
  const [filters, setFilters] = useState({
    type: "",
    minPrice: "",
    maxPrice: "",
    minGuests: "",
    city: "",
  })

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)

    // Remove empty filters
    const cleanFilters = Object.fromEntries(Object.entries(newFilters).filter(([_, v]) => v !== ""))

    onFiltersChange(cleanFilters)
  }

  const clearFilters = () => {
    setFilters({
      type: "",
      minPrice: "",
      maxPrice: "",
      minGuests: "",
      city: "",
    })
    onFiltersChange({})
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
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Filtres</h3>
        <button onClick={clearFilters} className="text-sm text-blue-600 hover:text-blue-800">
          Effacer tout
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Type d'habitat</label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange("type", e.target.value)}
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
          <input
            type="text"
            value={filters.city}
            onChange={(e) => handleFilterChange("city", e.target.value)}
            placeholder="Rechercher une ville"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Prix par nuit (€)</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange("minPrice", e.target.value)}
              placeholder="Min"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
              placeholder="Max"
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de voyageurs minimum</label>
          <select
            value={filters.minGuests}
            onChange={(e) => handleFilterChange("minGuests", e.target.value)}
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
    </div>
  )
}
