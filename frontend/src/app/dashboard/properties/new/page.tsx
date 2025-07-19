"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"
import { PropertyType } from "@/types/property"
import { createProperty } from "@/lib/api"

export default function NewPropertyPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: PropertyType.OTHER,
    pricePerNight: 0,
    maxGuests: 1,
    bedrooms: 1,
    bathrooms: 1,
    address: "",
    city: "",
    postalCode: "",
    country: "",
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const router = useRouter()
  const { user } = useAuth()

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Le titre est requis"
    }

    if (!formData.description.trim()) {
      newErrors.description = "La description est requise"
    }

    if (formData.pricePerNight <= 0) {
      newErrors.pricePerNight = "Le prix par nuit doit être supérieur à 0"
    }

    if (formData.maxGuests <= 0) {
      newErrors.maxGuests = "Le nombre de voyageurs doit être supérieur à 0"
    }
    
    if (formData.bedrooms <= 0) {
        newErrors.bedrooms = "Le nombre de chambres doit être supérieur à 0"
    }

    if (formData.bathrooms <= 0) {
        newErrors.bathrooms = "Le nombre de salles de bain doit être supérieur à 0"
    }

    if (!formData.address.trim()) {
        newErrors.address = "L'adresse est requise"
    }

    if (!formData.city.trim()) {
        newErrors.city = "La ville est requise"
    }

    if (!formData.postalCode.trim()) {
        newErrors.postalCode = "Le code postal est requis"
    }

    if (!formData.country.trim()) {
        newErrors.country = "Le pays est requis"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      await createProperty(formData)
      router.push("/dashboard/properties")
    } catch (error) {
      // Error is handled in the createProperty function
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))

    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Ajouter une nouvelle propriété
          </h2>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="shadow sm:rounded-md sm:overflow-hidden">
            <div className="px-4 py-5 bg-white space-y-6 sm:p-6">
              <div className="grid grid-cols-6 gap-6">
                <div className="col-span-6">
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Titre
                  </label>
                  <input
                    type="text"
                    name="title"
                    id="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.title ? "border-red-500" : ""
                    }`}
                  />
                  {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}
                </div>

                <div className="col-span-6">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    name="description"
                    id="description"
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.description ? "border-red-500" : ""
                    }`}
                  />
                  {errors.description && <p className="mt-2 text-sm text-red-600">{errors.description}</p>}
                </div>

                <div className="col-span-6 sm:col-span-3">
                  <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                    Type de propriété
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  >
                    {Object.values(PropertyType).map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-6 sm:col-span-3">
                  <label htmlFor="pricePerNight" className="block text-sm font-medium text-gray-700">
                    Prix par nuit (€)
                  </label>
                  <input
                    type="number"
                    name="pricePerNight"
                    id="pricePerNight"
                    value={formData.pricePerNight}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.pricePerNight ? "border-red-500" : ""
                    }`}
                  />
                  {errors.pricePerNight && <p className="mt-2 text-sm text-red-600">{errors.pricePerNight}</p>}
                </div>

                <div className="col-span-6 sm:col-span-2">
                  <label htmlFor="maxGuests" className="block text-sm font-medium text-gray-700">
                    Voyageurs max.
                  </label>
                  <input
                    type="number"
                    name="maxGuests"
                    id="maxGuests"
                    value={formData.maxGuests}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.maxGuests ? "border-red-500" : ""
                    }`}
                  />
                  {errors.maxGuests && <p className="mt-2 text-sm text-red-600">{errors.maxGuests}</p>}
                </div>

                <div className="col-span-6 sm:col-span-2">
                  <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">
                    Chambres
                  </label>
                  <input
                    type="number"
                    name="bedrooms"
                    id="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.bedrooms ? "border-red-500" : ""
                    }`}
                  />
                  {errors.bedrooms && <p className="mt-2 text-sm text-red-600">{errors.bedrooms}</p>}
                </div>

                <div className="col-span-6 sm:col-span-2">
                  <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">
                    Salles de bain
                  </label>
                  <input
                    type="number"
                    name="bathrooms"
                    id="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.bathrooms ? "border-red-500" : ""
                    }`}
                  />
                  {errors.bathrooms && <p className="mt-2 text-sm text-red-600">{errors.bathrooms}</p>}
                </div>

                <div className="col-span-6">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                    Adresse
                  </label>
                  <input
                    type="text"
                    name="address"
                    id="address"
                    value={formData.address}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.address ? "border-red-500" : ""
                    }`}
                  />
                  {errors.address && <p className="mt-2 text-sm text-red-600">{errors.address}</p>}
                </div>

                <div className="col-span-6 sm:col-span-6 lg:col-span-2">
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                    Ville
                  </label>
                  <input
                    type="text"
                    name="city"
                    id="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.city ? "border-red-500" : ""
                    }`}
                  />
                  {errors.city && <p className="mt-2 text-sm text-red-600">{errors.city}</p>}
                </div>

                <div className="col-span-6 sm:col-span-3 lg:col-span-2">
                  <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">
                    Code postal
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    id="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.postalCode ? "border-red-500" : ""
                    }`}
                  />
                  {errors.postalCode && <p className="mt-2 text-sm text-red-600">{errors.postalCode}</p>}
                </div>

                <div className="col-span-6 sm:col-span-3 lg:col-span-2">
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                    Pays
                  </label>
                  <input
                    type="text"
                    name="country"
                    id="country"
                    value={formData.country}
                    onChange={handleChange}
                    className={`mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md ${
                      errors.country ? "border-red-500" : ""
                    }`}
                  />
                  {errors.country && <p className="mt-2 text-sm text-red-600">{errors.country}</p>}
                </div>
              </div>
            </div>
            <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? "Sauvegarde..." : "Sauvegarder"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
