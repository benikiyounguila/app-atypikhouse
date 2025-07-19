"use client"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { propertiesApi, bookingsApi } from "../../../lib/api"
import { ReviewsList } from "../../../components/reviews/ReviewsList"
import { ReviewStats } from "../../../components/reviews/ReviewStats"
import { ReviewForm } from "../../../components/reviews/ReviewForm"
import { BookingForm } from "../../../components/bookings/BookingForm"
import { useAuth } from "@/hooks/useAuth"
import { toast } from "react-toastify"

export default function PropertyDetailPage() {
  const params = useParams()
  const { user } = useAuth()
  const [property, setProperty] = useState(null)
  const [userBooking, setUserBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (params.id) {
      fetchProperty()
      fetchUserBooking()
    }
  }, [params.id, user])

  const fetchProperty = async () => {
    try {
      const response = await propertiesApi.getById(params.id as string)
      setProperty(response.data)
      console.log("Property fetched:", response.data)
    } catch (error: any) {
      console.error("Error fetching property:", error)
      setError(error.message || "Erreur lors du chargement de la propriété")
    } finally {
      setLoading(false)
    }
  }

  const fetchUserBooking = async () => {
    if (!user) return

    try {
      const response = await bookingsApi.getByUserAndProperty(user.id, params.id as string)
      // Find a relevant booking (e.g., a completed one)
      const relevantBooking = response.data.find((b: any) => b.status === 'COMPLETED')
      setUserBooking(relevantBooking)
      console.log("User booking found:", relevantBooking)
    } catch (error: any) {
      console.log("Error fetching user booking or no booking found:", error)
      setUserBooking(null) // Ensure userBooking is null if no booking is found or an error occurs
      setError(error.message || "Erreur lors du chargement des réservations de l'utilisateur")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Propriété non trouvée</h1>
          <p className="text-gray-600">Cette propriété n'existe pas ou a été supprimée.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Détails de la propriété */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          {property.images && property.images.length > 0 && (
            <img
              src={property.images[0].url}
              alt={property.title}
              className="w-full h-96 object-cover"
            />
          )}
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
            <p className="text-gray-600 text-lg mb-4">{property.address}</p>
            <p className="text-gray-800 mb-4">{property.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Informations clés</h2>
                <ul className="list-disc list-inside text-gray-700">
                  <li>Type: {property.type}</li>
                  <li>Prix par nuit: {property.pricePerNight} €</li>
                  <li>Capacité: {property.maxGuests} personnes</li>
                  <li>Chambres: {property.bedrooms}</li>
                  <li>Salles de bain: {property.bathrooms}</li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Équipements</h2>
                <ul className="list-disc list-inside text-gray-700">
                  {property.amenities && property.amenities.map((amenity: string) => (
                    <li key={amenity}>{amenity}</li>
                  ))}   
                </ul>
              </div>
            </div>
            <BookingForm propertyId={property.id} pricePerNight={parseFloat(property.pricePerNight)} />
          </div>
        </div>

        {/* Section Commentaires et Évaluations */}
        <div className="space-y-8">
          {/* Statistiques des avis */}
          <ReviewStats reviews={property.reviews || []} />

          {/* Liste des commentaires */}
          <ReviewsList propertyId={property.id} />

          {/* Formulaire de commentaire (si l'utilisateur a séjourné) */}
          {user && userBooking && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Partagez votre expérience</h3>
              <ReviewForm
                bookingId={userBooking.id}
                propertyId={property.id}
                onReviewSubmitted={() => {
                  fetchProperty() // Refresh property details to show new review
                  toast.success("Merci pour votre commentaire !")
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}