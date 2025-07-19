"use client"

import type React from "react"

import { useState } from "react"
import { reviewsApi } from "@/lib/api"
import { toast } from "react-toastify"

interface ReviewFormProps {
  bookingId?: string
  propertyId: string
  onReviewSubmitted?: () => void
}

export function ReviewForm({ bookingId, propertyId, onReviewSubmitted }: ReviewFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const reviewData = {
        rating,
        comment,
        propertyId,
        ...(bookingId && { bookingId }), // Conditionally add bookingId
      }
      await reviewsApi.create(reviewData)
      toast.success("Commentaire publié avec succès !")
      setIsOpen(false)
      setComment("")
      setRating(5)
      onReviewSubmitted?.()
    } catch (error) {
      toast.error("Erreur lors de la publication du commentaire")
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors"
      >
        Laisser un commentaire
      </button>
    )
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">Laisser un commentaire</h4>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Note</label>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl ${
                  star <= rating ? "text-yellow-400" : "text-gray-300"
                } hover:text-yellow-400 transition-colors`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
            Commentaire
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            required
            minLength={10}
            maxLength={1000}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Partagez votre expérience..."
          />
          <p className="text-sm text-gray-500 mt-1">{comment.length}/1000 caractères</p>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading || comment.length < 10}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Publication..." : "Publier"}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  )
}
