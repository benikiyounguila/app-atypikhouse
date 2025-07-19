"use client"

interface ReviewStatsProps {
  reviews: Array<{ rating: number }>
}

export function ReviewStats({ reviews }: ReviewStatsProps) {
  if (!reviews || reviews.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 text-center">
        <p className="text-gray-600">Aucune évaluation pour le moment</p>
      </div>
    )
  }

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const roundedAverage = Math.round(averageRating * 10) / 10

  // Calcul de la distribution des notes
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter((review) => review.rating === rating).length
    const percentage = (count / reviews.length) * 100
    return { rating, count, percentage }
  })

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`text-xl ${index < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}`}>
        ★
      </span>
    ))
  }

  return (
    <div className="bg-white border rounded-lg p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Évaluations des voyageurs</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Note moyenne */}
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">{roundedAverage}</div>
          <div className="flex justify-center mb-2">{renderStars(averageRating)}</div>
          <p className="text-gray-600">
            Basé sur {reviews.length} {reviews.length === 1 ? "avis" : "avis"}
          </p>
        </div>

        {/* Distribution des notes */}
        <div className="space-y-3">
          {ratingDistribution.map(({ rating, count, percentage }) => (
            <div key={rating} className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700 w-8">{rating}★</span>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 w-8">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
