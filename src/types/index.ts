// ─── Enums ────────────────────────────────────────────────────────────────────
export type UserRole = 'admin' | 'university' | 'landlord' | 'student'
export type Gender = 'male' | 'female'
export type UniversityType = 'government' | 'private'
export type BookingStatus = 'active' | 'terminated'
export type PaymentType = 'partial' | 'full'
export type PaymentMethod = 'mtn_mobile_money' | 'airtel_mobile_money'
export type PaymentStatus = 'success' | 'failed'

// ─── Core models ──────────────────────────────────────────────────────────────
export interface User {
  id: string
  clerkId: string
  role: UserRole
  isSuspended: boolean
  firstLogin: boolean
  createdAt: string
  updatedAt: string
  profile: UniversityProfile | LandlordProfile | StudentProfile | null
}

export interface UniversityProfile {
  id: string
  userId: string
  universityName: string
  location: string
  type: UniversityType
  email: string
  createdAt: string
  updatedAt: string
}

export interface LandlordProfile {
  id: string
  userId: string
  universityId: string
  fullName: string
  gender: Gender
  nin: string
  maritalStatus: string
  landlordCode: string
  whatsappNumber: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface StudentProfile {
  id: string
  userId: string
  universityId: string
  registrationNumber: string
  surname: string
  otherNames: string
  gender: Gender
  studentEmail: string
  createdAt: string
  updatedAt: string
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export interface OverviewStats {
  totalUniversities: number
  totalLandlords: number
  totalStudents: number
  totalHostels: number
  totalRooms: number
  totalActiveBookings: number
  totalTerminatedBookings: number
  suspendedUsers: number
  totalOccupiedSlots: number
  totalCapacity: number
}

export interface RevenueStats {
  totalRevenue: number
  successfulPayments: number
  failedPayments: number
  byMethod: { method: string; count: number; total: number }[]
  byType: { type: string; count: number; total: number }[]
}

export interface UniversityBreakdown {
  universityId: string
  universityName: string
  type: UniversityType
  landlordCount: number
  studentCount: number
  hostelCount: number
  totalRooms: number
  totalCapacity: number
  occupiedSlots: number
  occupancyRate: number
}

export interface RecentRegistrations {
  newStudents: number
  newLandlords: number
  newUniversities: number
  windowDays: number
}

export interface DashboardData {
  overview: OverviewStats
  revenue: RevenueStats
  universities: UniversityBreakdown[]
  recentRegistrations: RecentRegistrations
}

// ─── Admin profile ────────────────────────────────────────────────────────────
export interface AdminProfile {
  id: string
  clerkId: string
  role: string
  isSuspended: boolean
  firstLogin: boolean
  createdAt: string
  updatedAt: string
}

// ─── Forms ────────────────────────────────────────────────────────────────────
export interface CreateUniversityForm {
  university_name: string
  location: string
  type: UniversityType
  email: string
  password: string
}

// ─── API response wrapper ─────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}
