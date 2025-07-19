"use client"

import Link from "next/link"
import { SearchForm } from "@/components/search/SearchForm"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-green-600 to-blue-600 text-white">
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Découvrez des habitats <span className="text-yellow-400">atypiques</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Vivez une expérience unique dans des logements extraordinaires : cabanes dans les arbres, yourtes, dômes et
          bien plus encore.
        </p>
        <div className="max-w-4xl mx-auto mb-8">
          <SearchForm />
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/properties"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Explorer les logements
          </Link>
          <Link
            href="/become-host"
            className="border-2 border-white hover:bg-white hover:text-gray-800 font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Devenir hôte
          </Link>
        </div>
      </div>
    </section>
  )
}
