"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import { authApi } from "../lib/api"    
import { toast } from "react-toastify"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: any) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    const userData = localStorage.getItem("user")

    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        localStorage.removeItem("authToken")
        localStorage.removeItem("user")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await authApi.login({ email, password })
      const { access_token, user: userData } = response.data

      localStorage.setItem("authToken", access_token)
      localStorage.setItem("user", JSON.stringify(userData))
      setUser(userData)

      toast.success("Connexion réussie !")
    } catch (error: any) {
      const message = error.response?.data?.message || "Erreur de connexion"
      toast.error(message)
      throw error
    }
  }

  const register = async (userData: any) => {
    try {
      await authApi.register(userData)
      toast.success("Inscription réussie ! Vous pouvez maintenant vous connecter.")
    } catch (error: any) {
      const message = error.response?.data?.message || "Erreur lors de l'inscription"
      toast.error(message)
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("user")
    setUser(null)
    toast.success("Déconnexion réussie")
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>              
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
