export interface Property {
  id: string
  title: string
  description: string
  type: PropertyType
  pricePerNight: number
  maxGuests: number
  bedrooms: number
  bathrooms: number
  images: string[]
  address: string
  city: string
  postalCode: string
  country: string
  latitude: number
  longitude: number
  status: PropertyStatus
  isAvailable: boolean
  owner: {
    id: string
    firstName: string
    lastName: string
    email: string
  }
  reviews?: Review[]
  equipments?: Equipment[]
  dynamicFields?: DynamicField[]
  createdAt: string
  updatedAt: string
}

export enum PropertyType {
  TREEHOUSE = "treehouse",
  YURT = "yurt",
  CABIN = "cabin",
  DOME = "dome",
  CONTAINER = "container",
  CAVE = "cave",
  BOAT = "boat",
  OTHER = "other",
}

export enum PropertyStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  PENDING = "pending",
  REJECTED = "rejected",
}

export interface Review {
  id: string
  rating: number
  comment: string
  author: {
    id: string
    firstName: string
    lastName: string
  }
  createdAt: string
}

export interface Equipment {
  id: string
  name: string
  description: string
}

export interface DynamicField {
  id: string
  name: string
  value: string | number | boolean
  fieldType: "text" | "numeric" | "boolean"
}
