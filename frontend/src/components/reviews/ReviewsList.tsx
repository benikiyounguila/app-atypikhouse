"use client"

import { useState, useEffect } from "react"
import { reviewsApi } from "@/lib/api"
import { toast } from "react-toastify"

interface Review {
  id: string
  rating: number
  comment: string
  createdAt: string
  author: {
    id: string
    firstName: string
    lastName: string
  }
}

interface ReviewsListProps {
  propertyId: string
}

export function ReviewsList({ propertyId }: ReviewsListProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchReviews()
  }, [propertyId, page])

  const fetchReviews = async () => {
    try {
      const response = await reviewsApi.getByProperty(propertyId, page, 10)
      setReviews(response.data.reviews)
      setTotalPages(response.data.totalPages)
    } catch (error) {
      toast.error("Erreur lors du chargement des commentaires")
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`text-lg ${index < rating ? "text-yellow-400" : "text-gray-300"}`}>
        ★
      </span>
    ))
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900">Commentaires ({reviews.length})</h3>

      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Aucun commentaire pour le moment</p>
          <p className="text-sm text-gray-500 mt-2">Soyez le premier à partager votre expérience !</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-semibold">
                      {review.author.firstName[0]}
                      {review.author.lastName[0]}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {review.author.firstName} {review.author.lastName}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  {renderStars(review.rating)}
                  <span className="ml-2 text-sm text-gray-600">{review.rating}/5</span>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">{review.comment}</p>
            </div>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center space-x-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-4 py-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Précédent
              </button>

              <span className="px-4 py-2 text-sm text-gray-600">
                Page {page} sur {totalPages}
              </span>

              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="px-4 py-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Suivant
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
