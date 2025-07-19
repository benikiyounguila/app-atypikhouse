"use client"

import { useAuth } from "../../hooks/useAuth"
import { TenantDashboard } from "@/components/dashboard/TenantDashboard"
import { OwnerDashboard } from "@/components/dashboard/OwnerDashboard"
import { AdminDashboard } from "@/components/dashboard/AdminDashboard"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const renderDashboard = () => {
    switch (user.role) {
      case "tenant":
        return <TenantDashboard />
      case "owner":
        return <OwnerDashboard />
      case "admin":
      case "moderator":
        return <AdminDashboard />
      default:
        return <TenantDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Bonjour {user.firstName} {user.lastName}
          </h1>
          <p className="text-gray-600 mt-2">
            {user.role === "tenant" && "Gérez vos réservations et découvrez de nouveaux logements"}
            {user.role === "owner" && "Gérez vos propriétés et réservations"}
            {(user.role === "admin" || user.role === "moderator") && "Administration de la plateforme"}
          </p>
        </div>

        {renderDashboard()}
      </div>
    </div>
  )
}
