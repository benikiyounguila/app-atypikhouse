// src/components/home/FeaturedProperties.tsx
import React from "react";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Property, PropertyType } from "@/types/property";

const featuredProperties: Property[] = [
  {
    id: "1",
    title: "Cabane dans les arbres",
    description: "Une cabane confortable dans les arbres.",
    type: PropertyType.TREEHOUSE,
    pricePerNight: 120,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    images: ["/placeholder.svg?height=200&width=300"],
    address: "123 Rue de la Forêt",
    city: "Paris",
    postalCode: "75001",
    country: "France",
    latitude: 48.8566,
    longitude: 2.3522,
    status: "active" as any,
    isAvailable: true,
    owner: {
      id: "1",
      firstName: "John",
      lastName: "Doe",
      email: "johndoe@email.com"
    },
    reviews: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Yourte mongole",
    description: "Une yourte traditionnelle pour une expérience unique.",
    type: PropertyType.YURT,
    pricePerNight: 80,
    maxGuests: 4,
    bedrooms: 1,
    bathrooms: 1,
    images: ["/placeholder.svg?height=200&width=300"],
    address: "456 Chemin de la Steppe",
    city: "Marseille",
    postalCode: "13001",
    country: "France",
    latitude: 43.2965,
    longitude: 5.3698,
    status: "active" as any,
    isAvailable: true,
    owner: {
      id: "2",
      firstName: "Jane",
      lastName: "Doe",
      email: "janedoe@email.com"
    },
    reviews: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Dôme géodésique",
    description: "Un dôme moderne avec une vue imprenable.",
    type: PropertyType.DOME,
    pricePerNight: 150,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: 1,
    images: ["/placeholder.svg?height=200&width=300"],
    address: "789 Avenue des Montagnes",
    city: "Lyon",
    postalCode: "69001",
    country: "France",
    latitude: 45.764,
    longitude: 4.8357,
    status: "active" as any,
    isAvailable: true,
    owner: {
      id: "3",
      firstName: "Jim",
      lastName: "Beam",
      email: "jimbeam@email.com"
    },
    reviews: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function FeaturedProperties() {
  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Nos hébergements en vedette</h2>
          <a href="/properties" className="text-blue-600 hover:text-blue-800">
            Voir tout &rarr;
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
}