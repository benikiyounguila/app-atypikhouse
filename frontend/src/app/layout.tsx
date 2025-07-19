import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Providers } from "./providers"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "@/app/globals.css"
import { AuthProvider } from "@/hooks/useAuth";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AtypikHouse - Locations d'habitats atypiques",
  description: "Découvrez et réservez des habitats atypiques uniques pour vos vacances",
  keywords: "location, habitat atypique, cabane, yourte, vacances",
  authors: [{ name: "AtypikHouse Team" }],
  robots: "index, follow",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Providers>
          <AuthProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
            />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
