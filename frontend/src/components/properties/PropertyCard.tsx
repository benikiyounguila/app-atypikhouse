import Image from "next/image"
import Link from "next/link"
import type { Property } from "@/types/property"

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const averageRating =
    property.reviews?.length > 0
      ? property.reviews.reduce((sum, review) => sum + review.rating, 0) / property.reviews.length
      : 0

  return (
    <Link href={`/properties/${property.id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative h-48">
          <Image
            src={property.images?.[0] || "/placeholder.svg?height=200&width=300"}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-sm font-semibold">
            {property.type}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{property.title}</h3>

          <p className="text-gray-600 text-sm mb-2 line-clamp-2">{property.description}</p>

          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">
              {property.city}, {property.country}
            </span>
            {averageRating > 0 && (
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="text-sm ml-1">{averageRating.toFixed(1)}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Jusqu'à {property.maxGuests} voyageurs</div>
            <div className="text-lg font-bold">
              {property.pricePerNight}€ <span className="text-sm font-normal">/ nuit</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
