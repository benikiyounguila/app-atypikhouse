"use client"

import Image from "next/image"
import Link from "next/link"

interface BookingCardProps {
  booking: {
    id: string
    checkInDate: string
    checkOutDate: string
    numberOfGuests: number
    totalPrice: number
    status: string
    property?: {
      id: string
      title: string
      city: string
      images: string[]
    }
    tenant?: {
      firstName: string
      lastName: string
      email: string
    }
  }
  onConfirm?: (bookingId: string) => void
  onCancel?: (bookingId: string) => void
  showCancelButton?: boolean
  showOwnerActions?: boolean
}

export function BookingCard({
  booking,
  onConfirm,
  onCancel,
  showCancelButton = false,
  showOwnerActions = false,
}: BookingCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmée"
      case "pending":
        return "En attente"
      case "cancelled":
        return "Annulée"
      case "completed":
        return "Terminée"
      default:
        return status
    }
  }

  const canCancel = booking.status === "pending" || booking.status === "confirmed"
  const isPast = new Date(booking.checkOutDate) < new Date()

  return (
    <div className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row gap-6">
        {booking.property && (
          <div className="md:w-48 h-32 relative rounded-lg overflow-hidden">
            <Image
              src={booking.property.images?.[0] || "/placeholder.svg?height=128&width=192"}
              alt={booking.property.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="flex-1">
          <div className="flex justify-between items-start mb-4">
            <div>
              {booking.property && (
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  <Link href={`/properties/${booking.property.id}`} className="hover:text-green-600">
                    {booking.property.title}
                  </Link>
                </h3>
              )}
              {booking.tenant && (
                <p className="text-gray-600 mb-1">
                  Locataire: {booking.tenant.firstName} {booking.tenant.lastName}
                </p>
              )}
              <p className="text-sm text-gray-500">
                Du {new Date(booking.checkInDate).toLocaleDateString()} au{" "}
                {new Date(booking.checkOutDate).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500">{booking.numberOfGuests} voyageur(s)</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
              {getStatusText(booking.status)}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-lg font-bold text-gray-900">{booking.totalPrice.toLocaleString()}€</div>

            <div className="flex space-x-2">
              {showOwnerActions && booking.status === "pending" && (
                <>
                  <button
                    onClick={() => onConfirm?.(booking.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors"
                  >
                    Confirmer
                  </button>
                  <button
                    onClick={() => onCancel?.(booking.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                  >
                    Refuser
                  </button>
                </>
              )}

              {showCancelButton && canCancel && !isPast && (
                <button
                  onClick={() => onCancel?.(booking.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                >
                  Annuler
                </button>
              )}

              {booking.tenant && (
                <Link
                  href={`/messages?user=${booking.tenant.email}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                >
                  Contacter
                </Link>
              )}

              <Link
                href={`/bookings/${booking.id}`}
                className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors"
              >
                Détails
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
