"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { propertiesApi, bookingsApi } from "@/lib/api"
import { PropertyCard } from "@/components/properties/PropertyCard"
import { BookingCard } from "@/components/bookings/BookingCard"
import { toast } from "react-toastify"

interface Property {
  id: string
  title: string
  type: string
  pricePerNight: number
  status: string
  isAvailable: boolean
  images: string[]
  city: string
  country: string
}

interface Booking {
  id: string
  checkInDate: string
  checkOutDate: string
  numberOfGuests: number
  totalPrice: number
  status: string
  tenant: {
    firstName: string
    lastName: string
    email: string
  }
  property: {
    title: string
  }
}

export function OwnerDashboard() {
  const [properties, setProperties] = useState<Property[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [propertiesResponse, bookingsResponse] = await Promise.all([
        propertiesApi.getMyProperties(),
        bookingsApi.getAll(),
      ])
      setProperties(propertiesResponse.data)
      setBookings(bookingsResponse.data)
    } catch (error) {
      toast.error("Erreur lors du chargement des données")
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmBooking = async (bookingId: string) => {
    try {
      await bookingsApi.update(bookingId, { status: "confirmed" })
      toast.success("Réservation confirmée")
      fetchData()
    } catch (error) {
      toast.error("Erreur lors de la confirmation")
    }
  }

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await bookingsApi.cancel(bookingId)
      toast.success("Réservation annulée")
      fetchData()
    } catch (error) {
      toast.error("Erreur lors de l'annulation")
    }
  }

  const totalRevenue = bookings
    .filter((booking) => booking.status === "confirmed" || booking.status === "completed")
    .reduce((sum, booking) => sum + booking.totalPrice, 0)

  const pendingBookings = bookings.filter((booking) => booking.status === "pending")
  const activeProperties = properties.filter((property) => property.status === "active")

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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Propriétés actives</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{activeProperties.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Réservations en attente</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">{pendingBookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Total réservations</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{bookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900">Revenus totaux</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">{totalRevenue.toLocaleString()}€</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/dashboard/properties/new"
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            Ajouter une propriété
          </Link>
          <Link
            href="/dashboard/calendar"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Gérer le calendrier
          </Link>
          <Link
            href="/dashboard/analytics"
            className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors"
          >
            Voir les statistiques
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "overview"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Vue d'ensemble
            </button>
            <button
              onClick={() => setActiveTab("properties")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "properties"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Mes propriétés ({properties.length})
            </button>
            <button
              onClick={() => setActiveTab("bookings")}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "bookings"
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Réservations ({bookings.length})
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {pendingBookings.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Réservations en attente ({pendingBookings.length})
                  </h4>
                  <div className="space-y-4">
                    {pendingBookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-medium">{booking.property.title}</h5>
                            <p className="text-gray-600">
                              {booking.tenant.firstName} {booking.tenant.lastName}
                            </p>
                            <p className="text-sm text-gray-500">
                              Du {new Date(booking.checkInDate).toLocaleDateString()} au{" "}
                              {new Date(booking.checkOutDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleConfirmBooking(booking.id)}
                              className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700"
                            >
                              Confirmer
                            </button>
                            <button
                              onClick={() => handleCancelBooking(booking.id)}
                              className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700"
                            >
                              Refuser
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Propriétés récentes</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {properties.slice(0, 3).map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "properties" && (
            <div>
              {properties.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune propriété</h3>
                  <p className="text-gray-600 mb-4">Commencez par ajouter votre première propriété</p>
                  <Link
                    href="/dashboard/properties/new"
                    className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
                  >
                    Ajouter une propriété
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} showOwnerActions={true} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "bookings" && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune réservation</h3>
                  <p className="text-gray-600">Les réservations pour vos propriétés apparaîtront ici</p>
                </div>
              ) : (
                bookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onConfirm={handleConfirmBooking}
                    onCancel={handleCancelBooking}
                    showOwnerActions={true}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
