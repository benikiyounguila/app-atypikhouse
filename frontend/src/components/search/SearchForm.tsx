"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Calendar } from "react-calendar"
import "react-calendar/dist/Calendar.css"

interface SearchFormData {
  destination: string
  checkIn: Date | null
  checkOut: Date | null
  guests: number
}

export function SearchForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<SearchFormData>({
    destination: "",
    checkIn: null,
    checkOut: null,
    guests: 1,
  })
  const [showCalendar, setShowCalendar] = useState<"checkIn" | "checkOut" | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const searchParams = new URLSearchParams()
    if (formData.destination) searchParams.set("destination", formData.destination)
    if (formData.checkIn) searchParams.set("checkIn", formData.checkIn.toISOString())
    if (formData.checkOut) searchParams.set("checkOut", formData.checkOut.toISOString())
    searchParams.set("guests", formData.guests.toString())

    router.push(`/properties?${searchParams.toString()}`)
  }

  const handleDateChange = (date: Date, type: "checkIn" | "checkOut") => {
    setFormData((prev) => ({ ...prev, [type]: date }))
    setShowCalendar(null)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
          <input
            type="text"
            value={formData.destination}
            onChange={(e) => setFormData((prev) => ({ ...prev, destination: e.target.value }))}
            placeholder="Où souhaitez-vous aller ?"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
          />
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Arrivée</label>
          <button
            type="button"
            onClick={() => setShowCalendar(showCalendar === "checkIn" ? null : "checkIn")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-left text-gray-900"
          >
            {formData.checkIn ? formData.checkIn.toLocaleDateString() : "Sélectionner"}
          </button>
          {showCalendar === "checkIn" && (
            <div className="absolute top-full left-0 z-10 mt-1">
              <Calendar
                onChange={(date) => handleDateChange(date as Date, "checkIn")}
                value={formData.checkIn}
                minDate={new Date()}
              />
            </div>
          )}
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Départ</label>
          <button
            type="button"
            onClick={() => setShowCalendar(showCalendar === "checkOut" ? null : "checkOut")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-left text-gray-900"
          >
            {formData.checkOut ? formData.checkOut.toLocaleDateString() : "Sélectionner"}
          </button>
          {showCalendar === "checkOut" && (
            <div className="absolute top-full left-0 z-10 mt-1">
              <Calendar
                onChange={(date) => handleDateChange(date as Date, "checkOut")}
                value={formData.checkOut}
                minDate={formData.checkIn || new Date()}
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Voyageurs</label>
          <select
            value={formData.guests}
            onChange={(e) => setFormData((prev) => ({ ...prev, guests: Number.parseInt(e.target.value) }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "voyageur" : "voyageurs"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition-colors"
      >
        Rechercher
      </button>
    </form>
  )
}
