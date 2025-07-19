"use client"

import { useState, useEffect } from "react"
import { bookingsApi } from "@/lib/api"
import { toast } from "react-toastify"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"

interface BookingFormProps {
  propertyId: string
  pricePerNight: number
}

export function BookingForm({ propertyId, pricePerNight }: BookingFormProps) {
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)
  const [guests, setGuests] = useState(1)
  const [loading, setLoading] = useState(false)
  const [excludedDates, setExcludedDates] = useState<Date[]>([])

  useEffect(() => {
    const fetchBookedDates = async () => {
      try {
        const response = await bookingsApi.getConfirmedByProperty(propertyId)
        const bookedDates: Date[] = []
        response.data.forEach((booking: any) => {
          const checkIn = new Date(booking.checkInDate)
          const checkOut = new Date(booking.checkOutDate)
          for (let d = new Date(checkIn); d <= checkOut; d.setDate(d.getDate() + 1)) {
            bookedDates.push(new Date(d))
          }
        })
        setExcludedDates(bookedDates)
      } catch (error) {
        console.error("Error fetching booked dates:", error)
        toast.error("Erreur lors du chargement des dates réservées.")
      }
    }

    fetchBookedDates()
  }, [propertyId])

  const calculateTotalPrice = () => {
    if (!startDate || !endDate) return 0
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays * pricePerNight
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!startDate || !endDate || guests < 1) {
      toast.error("Veuillez remplir tous les champs requis.")
      return
    }

    // Basic client-side check for excluded dates
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      if (excludedDates.some(excludedDate => excludedDate.toDateString() === d.toDateString())) {
        toast.error("Les dates sélectionnées chevauchent une réservation existante.")
        return
      }
    }

    setLoading(true)
    try {
      await bookingsApi.create({
        propertyId,
        checkInDate: startDate.toISOString().split('T')[0],
        checkOutDate: endDate.toISOString().split('T')[0],
        numberOfGuests: guests,
        // specialRequests: '', // à ajouter si tu veux gérer ce champ
      })
      toast.success("Réservation effectuée avec succès !")
      setStartDate(null)
      setEndDate(null)
      setGuests(1)
    } catch (error: any) {
      const message = error.response?.data?.message || "Erreur lors de la réservation."
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Réserver ce logement</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
            Date d'arrivée
          </label>
          <DatePicker
            id="startDate"
            selected={startDate}
            onChange={(date: Date | null) => setStartDate(date)}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            minDate={new Date()}
            dateFormat="dd/MM/yyyy"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholderText="Sélectionner une date"
            required
            excludeDates={excludedDates}
          />
        </div>
        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
            Date de départ
          </label>
          <DatePicker
            id="endDate"
            selected={endDate}
            onChange={(date: Date | null) => setEndDate(date)}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate || new Date()}
            dateFormat="dd/MM/yyyy"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholderText="Sélectionner une date"
            required
            excludeDates={excludedDates}
          />
        </div>
        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
            Nombre de personnes
          </label>
          <input
            type="number"
            id="guests"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            required
          />
        </div>
        <div className="text-lg font-bold text-gray-900">
          Prix total: {calculateTotalPrice().toFixed(2)} €
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Réservation en cours..." : "Réserver maintenant"}
        </button>
      </form>
    </div>
  )
}
