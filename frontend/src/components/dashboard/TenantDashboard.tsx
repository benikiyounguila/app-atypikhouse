"use client"

import { useState, useEffect } from "react"
import { bookingsApi } from "@/lib/api"
import { BookingCard } from "@/components/bookings/BookingCard"
import { ReviewForm } from "@/components/reviews/ReviewForm"
import { toast } from "react-toastify"

interface Booking {
  id: string
  checkInDate: string
  checkOutDate: string
  numberOfGuests: number
  totalPrice: number
  status: string
  property: {
    id: string
    title: string
    city: string
    images: string[]
  }
}

export function TenantDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("current")

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await bookingsApi.getAll()
      setBookings(response.data)
    } catch (error) {
      toast.error("Erreur lors du chargement des réservations")
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await bookingsApi.cancel(bookingId)
      toast.success("Réservation annulée avec succès")
      fetchBookings()
    } catch (error) {
      toast.error("Erreur lors de l'annulation")
    }
  }

  const currentBookings = bookings.filter(
    (booking) => booking.status === "confirmed" && new Date(booking.checkInDate) >= new Date(),
  )

  const pastBookings = bookings.filter(
    (booking) => booking.status === "completed" || new Date(booking.checkOutDate) < new Date(),
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Réservations actuelles</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{currentBookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Séjours passés</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{pastBookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Total dépensé</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {bookings.reduce((sum, booking) => sum + booking.totalPrice, 0).toLocaleString()}€
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("current")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "current"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Réservations actuelles ({currentBookings.length})
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "past"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Historique ({pastBookings.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "current" && (
            <div className="space-y-4">
              {currentBookings.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune réservation en cours</h3>
                  <p className="text-gray-600 mb-4">Découvrez nos habitats atypiques pour votre prochain séjour</p>
                  <a
                    href="/properties"
                    className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
                  >
                    Découvrir les logements
                  </a>
                </div>
              ) : (
                currentBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onCancel={handleCancelBooking}
                    showCancelButton={true}
                  />
                ))
              )}
            </div>
          )}

          {activeTab === "past" && (
            <div className="space-y-4">
              {pastBookings.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun séjour passé</h3>
                  <p className="text-gray-600">Vos anciens séjours apparaîtront ici</p>
                </div>
              ) : (
                pastBookings.map((booking) => (
                  <div key={booking.id} className="space-y-4">
                    <BookingCard booking={booking} showCancelButton={false} />
                    <ReviewForm bookingId={booking.id} propertyId={booking.property.id} />
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
