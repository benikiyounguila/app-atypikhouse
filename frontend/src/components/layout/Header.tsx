"use client"

import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/hooks/useAuth"

export function Header() {
  const { user, logout, isAuthenticated } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full"></div>
            <span className="text-xl font-bold text-gray-900">AtypikHouse</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/properties" className="text-gray-700 hover:text-green-600">
              Découvrir
            </Link>
            <Link href="/become-host" className="text-gray-700 hover:text-green-600 font-medium">
              Devenir propriétaire
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="text-gray-700 hover:text-green-600">
                  Tableau de bord
                </Link>
                <button onClick={logout} className="text-gray-700 hover:text-green-600">
                  Déconnexion
                </button>
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  {user?.firstName?.[0]?.toUpperCase()}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/login" className="text-gray-700 hover:text-green-600">
                  Connexion
                </Link>
                <Link href="/register" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                  Inscription
                </Link>
              </div>
            )}
          </nav>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/properties" className="text-gray-700">
                Découvrir
              </Link>
              <Link href="/become-host" className="text-gray-700">
                Devenir hôte
              </Link>
              {isAuthenticated ? (
                <>
                  <Link href="/dashboard" className="text-gray-700">
                    Tableau de bord
                  </Link>
                  <button onClick={logout} className="text-left text-gray-700">
                    Déconnexion
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-700">
                    Connexion
                  </Link>
                  <Link href="/register" className="text-gray-700">
                    Inscription
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
