"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useAuth } from "@/hooks/useAuth"
import { useRouter } from "next/navigation"

export default function BecomeHostPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("benefits")

  const benefits = [
    {
      icon: "💰",
      title: "Revenus supplémentaires",
      description: "Générez des revenus passifs en louant votre propriété unique quand vous ne l'utilisez pas.",
      details: "Nos propriétaires gagnent en moyenne 800€ à 2500€ par mois selon la saison et le type d'habitat.",
    },
    {
      icon: "🌍",
      title: "Communauté mondiale",
      description: "Rejoignez une communauté de propriétaires passionnés d'habitats atypiques.",
      details: "Échangez avec plus de 10 000 propriétaires dans le monde entier et partagez vos expériences.",
    },
    {
      icon: "🛡️",
      title: "Protection complète",
      description: "Bénéficiez de notre assurance propriétaire et de notre support client 24/7.",
      details: "Couverture jusqu'à 1M€ pour les dommages, assistance juridique et support technique inclus.",
    },
    {
      icon: "📈",
      title: "Outils de gestion",
      description: "Gérez facilement vos réservations, prix et disponibilités depuis votre tableau de bord.",
      details: "Calendrier intelligent, ajustement automatique des prix, statistiques détaillées.",
    },
    {
      icon: "🎯",
      title: "Marketing ciblé",
      description: "Votre propriété est mise en avant auprès de voyageurs recherchant des expériences uniques.",
      details: "SEO optimisé, présence sur les réseaux sociaux, partenariats avec des influenceurs voyage.",
    },
    {
      icon: "⚡",
      title: "Mise en ligne rapide",
      description: "Publiez votre annonce en moins de 30 minutes avec notre processus simplifié.",
      details: "Assistant de création guidé, photos professionnelles optionnelles, validation en 24h.",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Créez votre compte",
      description: "Inscrivez-vous gratuitement en tant que propriétaire",
      icon: "👤",
    },
    {
      number: "02",
      title: "Ajoutez votre propriété",
      description: "Décrivez votre habitat atypique avec photos et équipements",
      icon: "🏠",
    },
    {
      number: "03",
      title: "Fixez vos prix",
      description: "Définissez vos tarifs et disponibilités",
      icon: "💵",
    },
    {
      number: "04",
      title: "Recevez des réservations",
      description: "Accueillez vos premiers voyageurs et générez des revenus",
      icon: "📅",
    },
  ]

  const testimonials = [
    {
      name: "Sophie Dubois",
      location: "Propriétaire d'une cabane dans les Vosges",
      text: "Grâce à AtypikHouse, ma cabane dans les arbres me rapporte 1500€ par mois. L'équipe est fantastique et les voyageurs respectueux !",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Marc Lefebvre",
      location: "Propriétaire d'une yourte en Bretagne",
      text: "J'ai rejoint AtypikHouse il y a 2 ans. Mes revenus ont doublé et j'ai rencontré des voyageurs formidables du monde entier.",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60",
    },
    {
      name: "Claire Moreau",
      location: "Propriétaire d'un dôme en Provence",
      text: "La plateforme est intuitive, le support client réactif. Mon dôme affiche complet 8 mois sur 12 !",
      rating: 5,
      avatar: "/placeholder.svg?height=60&width=60",
    },
  ]

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push("/dashboard/properties/new")
    } else {
      router.push("/register?role=owner")
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Transformez votre habitat atypique en
                <span className="text-yellow-400"> source de revenus</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Rejoignez plus de 10 000 propriétaires qui génèrent des revenus passifs en partageant leurs espaces
                uniques avec des voyageurs du monde entier.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105"
                >
                  Commencer maintenant
                </button>
                <button
                  onClick={() => setActiveTab("calculator")}
                  className="border-2 border-white hover:bg-white hover:text-gray-800 font-semibold py-4 px-8 rounded-lg text-lg transition-colors"
                >
                  Calculer mes revenus
                </button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Propriétaire heureux devant sa cabane"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-gray-800 p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold text-green-600">1 847€</div>
                <div className="text-sm">Revenus moyens/mois</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8 overflow-x-auto">
            {[
              { id: "benefits", label: "Avantages", icon: "✨" },
              { id: "steps", label: "Comment ça marche", icon: "🚀" },
              { id: "calculator", label: "Calculateur", icon: "💰" },
              { id: "testimonials", label: "Témoignages", icon: "💬" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-green-600 text-green-600"
                    : "border-transparent text-gray-600 hover:text-green-600"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Benefits Section */}
      {activeTab === "benefits" && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir AtypikHouse ?</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Découvrez tous les avantages de rejoindre la première plateforme dédiée aux habitats atypiques en
                France.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  <p className="text-sm text-gray-500">{benefit.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Steps Section */}
      {activeTab === "steps" && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comment devenir propriétaire ?</h2>
              <p className="text-xl text-gray-600">Suivez ces 4 étapes simples pour commencer à générer des revenus</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                onClick={handleGetStarted}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
              >
                Commencer dès maintenant
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Revenue Calculator */}
      {activeTab === "calculator" && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Calculez vos revenus potentiels</h2>
                <p className="text-xl text-gray-600">
                  Estimez combien vous pourriez gagner avec votre habitat atypique
                </p>
              </div>

              <RevenueCalculator />
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {activeTab === "testimonials" && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos propriétaires</h2>
              <p className="text-xl text-gray-600">
                Découvrez les témoignages de propriétaires qui ont transformé leur passion en revenus
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center mb-4">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à commencer votre aventure ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez des milliers de propriétaires qui font confiance à AtypikHouse
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGetStarted}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105"
            >
              Devenir propriétaire
            </button>
            <Link
              href="/contact"
              className="border-2 border-white hover:bg-white hover:text-gray-800 font-semibold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Composant calculateur de revenus
function RevenueCalculator() {
  const [formData, setFormData] = useState({
    propertyType: "treehouse",
    pricePerNight: 120,
    occupancyRate: 60,
    seasonalBonus: 20,
  })

  const propertyTypes = [
    { value: "treehouse", label: "Cabane dans les arbres", avgPrice: 120 },
    { value: "yurt", label: "Yourte", avgPrice: 85 },
    { value: "cabin", label: "Chalet/Cabane", avgPrice: 95 },
    { value: "dome", label: "Dôme", avgPrice: 110 },
    { value: "container", label: "Container aménagé", avgPrice: 75 },
    { value: "cave", label: "Habitat troglodyte", avgPrice: 90 },
    { value: "boat", label: "Bateau/Péniche", avgPrice: 100 },
  ]

  const calculateRevenue = () => {
    const daysPerMonth = 30
    const occupiedDays = (daysPerMonth * formData.occupancyRate) / 100
    const baseRevenue = occupiedDays * formData.pricePerNight
    const seasonalRevenue = (baseRevenue * formData.seasonalBonus) / 100
    const monthlyRevenue = baseRevenue + seasonalRevenue
    const yearlyRevenue = monthlyRevenue * 12

    return {
      monthly: Math.round(monthlyRevenue),
      yearly: Math.round(yearlyRevenue),
      occupiedDays: Math.round(occupiedDays),
    }
  }

  const revenue = calculateRevenue()

  const handlePropertyTypeChange = (type: string) => {
    const selectedType = propertyTypes.find((t) => t.value === type)
    setFormData((prev) => ({
      ...prev,
      propertyType: type,
      pricePerNight: selectedType?.avgPrice || 100,
    }))
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Paramètres de votre propriété</h3>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type d'habitat</label>
              <select
                value={formData.propertyType}
                onChange={(e) => handlePropertyTypeChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {propertyTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prix par nuit (€): {formData.pricePerNight}
              </label>
              <input
                type="range"
                min="50"
                max="300"
                value={formData.pricePerNight}
                onChange={(e) => setFormData((prev) => ({ ...prev, pricePerNight: Number.parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>50€</span>
                <span>300€</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Taux d'occupation (%): {formData.occupancyRate}
              </label>
              <input
                type="range"
                min="20"
                max="90"
                value={formData.occupancyRate}
                onChange={(e) => setFormData((prev) => ({ ...prev, occupancyRate: Number.parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>20%</span>
                <span>90%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bonus saisonnier (%): {formData.seasonalBonus}
              </label>
              <input
                type="range"
                min="0"
                max="50"
                value={formData.seasonalBonus}
                onChange={(e) => setFormData((prev) => ({ ...prev, seasonalBonus: Number.parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>0%</span>
                <span>50%</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Vos revenus estimés</h3>

          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">{revenue.monthly.toLocaleString()}€</div>
              <div className="text-gray-600 mb-4">par mois</div>

              <div className="text-2xl font-semibold text-gray-800 mb-2">{revenue.yearly.toLocaleString()}€</div>
              <div className="text-gray-600">par an</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Jours occupés par mois</span>
              <span className="font-semibold">{revenue.occupiedDays} jours</span>
            </div>

            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Prix moyen par nuit</span>
              <span className="font-semibold">{formData.pricePerNight}€</span>
            </div>

            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Taux d'occupation</span>
              <span className="font-semibold">{formData.occupancyRate}%</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note :</strong> Ces estimations sont basées sur les données moyennes de notre plateforme. Les
              revenus réels peuvent varier selon la localisation, la qualité de l'annonce et la saisonnalité.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
