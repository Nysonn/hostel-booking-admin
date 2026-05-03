import { useAuth } from '@clerk/clerk-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiRequest } from '../api/client'
import type {
  AdminProfile,
  CreateUniversityForm,
  DashboardData,
  LandlordProfile,
  OverviewStats,
  RecentRegistrations,
  RevenueStats,
  StudentProfile,
  UniversityBreakdown,
  UniversityProfile,
  User,
  UserRole,
} from '../types'

// ─── Query keys ───────────────────────────────────────────────────────────────
export const queryKeys = {
  me: ['me'] as const,
  dashboard: ['dashboard'] as const,
  overview: ['analytics', 'overview'] as const,
  revenue: ['analytics', 'revenue'] as const,
  universitiesBreakdown: ['analytics', 'universities'] as const,
  registrations: ['analytics', 'registrations'] as const,
  users: (role?: UserRole) => ['users', role ?? 'all'] as const,
  universities: ['universities'] as const,
  landlords: ['landlords'] as const,
  students: ['students'] as const,
}

// ─── Auth helper ──────────────────────────────────────────────────────────────
function useToken() {
  const { getToken } = useAuth()
  return async () => {
    const token = await getToken()
    if (!token) throw new Error('Not authenticated')
    return token
  }
}

// ─── Profile ──────────────────────────────────────────────────────────────────
export function useMe() {
  const getToken = useToken()
  return useQuery<AdminProfile>({
    queryKey: queryKeys.me,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<AdminProfile>('/admin/me', token)
    },
  })
}

// ─── Dashboard / Analytics ────────────────────────────────────────────────────
export function useDashboard() {
  const getToken = useToken()
  return useQuery<DashboardData>({
    queryKey: queryKeys.dashboard,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<DashboardData>('/admin/analytics/dashboard', token)
    },
  })
}

export function useOverview() {
  const getToken = useToken()
  return useQuery<OverviewStats>({
    queryKey: queryKeys.overview,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<OverviewStats>('/admin/analytics/overview', token)
    },
  })
}

export function useRevenue() {
  const getToken = useToken()
  return useQuery<RevenueStats>({
    queryKey: queryKeys.revenue,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<RevenueStats>('/admin/analytics/revenue', token)
    },
  })
}

export function useUniversitiesBreakdown() {
  const getToken = useToken()
  return useQuery<UniversityBreakdown[]>({
    queryKey: queryKeys.universitiesBreakdown,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<UniversityBreakdown[]>('/admin/analytics/universities', token)
    },
  })
}

export function useRecentRegistrations() {
  const getToken = useToken()
  return useQuery<RecentRegistrations>({
    queryKey: queryKeys.registrations,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<RecentRegistrations>('/admin/analytics/registrations', token)
    },
  })
}

// ─── Users ────────────────────────────────────────────────────────────────────
export function useUsers(role?: UserRole) {
  const getToken = useToken()
  return useQuery<User[]>({
    queryKey: queryKeys.users(role),
    queryFn: async () => {
      const token = await getToken()
      const query = role ? `?role=${role}` : ''
      return apiRequest<User[]>(`/admin/users${query}`, token)
    },
  })
}

export function useUniversities() {
  const getToken = useToken()
  return useQuery<UniversityProfile[]>({
    queryKey: queryKeys.universities,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<UniversityProfile[]>('/admin/universities', token)
    },
  })
}

export function useLandlords() {
  const getToken = useToken()
  return useQuery<LandlordProfile[]>({
    queryKey: queryKeys.landlords,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<LandlordProfile[]>('/admin/landlords', token)
    },
  })
}

export function useStudents() {
  const getToken = useToken()
  return useQuery<StudentProfile[]>({
    queryKey: queryKeys.students,
    queryFn: async () => {
      const token = await getToken()
      return apiRequest<StudentProfile[]>('/admin/students', token)
    },
  })
}

// ─── Mutations ────────────────────────────────────────────────────────────────
export function useSuspendUser() {
  const getToken = useToken()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (userId: string) => {
      const token = await getToken()
      return apiRequest<null>(`/admin/users/${userId}/suspend`, token, { method: 'PATCH' })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useUnsuspendUser() {
  const getToken = useToken()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (userId: string) => {
      const token = await getToken()
      return apiRequest<null>(`/admin/users/${userId}/unsuspend`, token, { method: 'PATCH' })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useDeleteUser() {
  const getToken = useToken()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (userId: string) => {
      const token = await getToken()
      return apiRequest<null>(`/admin/users/${userId}`, token, { method: 'DELETE' })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['users'] })
      void qc.invalidateQueries({ queryKey: queryKeys.universities })
      void qc.invalidateQueries({ queryKey: queryKeys.landlords })
      void qc.invalidateQueries({ queryKey: queryKeys.students })
      void qc.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}

export function useCreateUniversity() {
  const getToken = useToken()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (body: CreateUniversityForm) => {
      const token = await getToken()
      return apiRequest<UniversityProfile>('/admin/universities', token, {
        method: 'POST',
        body: JSON.stringify(body),
      })
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.universities })
      void qc.invalidateQueries({ queryKey: ['users'] })
      void qc.invalidateQueries({ queryKey: queryKeys.dashboard })
    },
  })
}
