import axios from "axios"


const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

// Create axios instance with default config
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "Une erreur est survenue"

    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem("authToken")
        localStorage.removeItem("user")
        window.location.href = "/login"
      }
    } else if (error.response?.status >= 500) {
      // Log server errors, but don't use toast here as it's a client function
      console.error("Server error:", message)
    } else {
      // Log other API errors
      console.error("API error:", message)
    }

    return Promise.reject(error)
  },
)


// Auth API
export const authApi = {
  login: (credentials: { email: string; password: string }) => api.post("/auth/login", credentials),

  register: (userData: {
    firstName: string
    lastName: string
    email: string
    password: string
    phone?: string
    role?: string
  }) => api.post("/auth/register", userData),

  logout: () => api.post("/auth/logout"),
}

// Properties API
export const propertiesApi = {
  getAll: (params?: any) => api.get("/properties", { params }),
  getById: (id: string) => api.get(`/properties/${id}`),
  create: (propertyData: any) => api.post("/properties", propertyData),
  update: (id: string, propertyData: any) => api.put(`/properties/${id}`, propertyData),
  delete: (id: string) => api.delete(`/properties/${id}`),
  uploadImages: (id: string, formData: FormData) =>
    api.post(`/properties/${id}/images`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
}

// Bookings API
export const bookingsApi = {
  getAll: () => api.get("/bookings"),
  getById: (id: string) => api.get(`/bookings/${id}`),
  create: (bookingData: any) => api.post("/bookings", bookingData),
  update: (id: string, bookingData: any) => api.put(`/bookings/${id}`, bookingData),
  cancel: (id: string) => api.patch(`/bookings/${id}/cancel`),
  getByUserAndProperty: (userId: string, propertyId: string) =>
    api.get(`/bookings`, { params: { userId, propertyId } }),
  getConfirmedByProperty: (propertyId: string) => api.get(`/bookings/property/${propertyId}/confirmed`),
}

// Payments API
export const paymentsApi = {
  createPaymentIntent: (bookingId: string) => api.post(`/payments/create-intent/${bookingId}`),
  confirmPayment: (paymentIntentId: string) => api.post(`/payments/confirm/${paymentIntentId}`),
}

// Reviews API
export const reviewsApi = {
  getByProperty: (propertyId: string) => api.get(`/reviews/property/${propertyId}`),
  create: (reviewData: any) => api.post("/reviews", reviewData),
  update: (id: string, reviewData: any) => api.put(`/reviews/${id}`, reviewData),
  delete: (id: string) => api.delete(`/reviews/${id}`),
}

export const createProperty = (propertyData: any) => api.post("/properties", propertyData);

// Admin API
export const adminApi = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getUsers: (params?: any) => api.get('/admin/users', { params }),
  getProperties: (params?: any) => api.get('/admin/properties', { params }),
  updateUserRole: (userId: string, role: string) => api.patch(`/admin/users/${userId}/role`, { role }),
  updateUserStatus: (userId: string, isActive: boolean) => api.patch(`/admin/users/${userId}/status`, { isActive }),
  updatePropertyStatus: (propertyId: string, status: string) => api.patch(`/admin/properties/${propertyId}/status`, { status }),
};
