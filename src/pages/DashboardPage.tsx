import {
  Building2,
  Home,
  GraduationCap,
  Hotel,
  BedDouble,
  CheckCircle2,
  XCircle,
  UserX,
  TrendingUp,
  CreditCard,
  Banknote,
  Users,
  BarChart3,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { useDashboard } from '../hooks/useAdminApi'
import StatCard from '../components/ui/StatCard'
import { DashboardSkeleton } from '../components/ui/Skeleton'
import ErrorAlert from '../components/ui/ErrorAlert'

const COLORS = ['#16a34a', '#4ade80', '#86efac', '#bbf7d0']

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-UG', {
    style: 'currency',
    currency: 'UGX',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useDashboard()

  if (isLoading) return <DashboardSkeleton />
  if (isError)
    return (
      <ErrorAlert
        message={(error as Error).message}
        onRetry={() => void refetch()}
      />
    )
  if (!data) return null

  const { overview, revenue, universities, recentRegistrations } = data

  const occupancyRate =
    overview.totalCapacity > 0
      ? Math.round((overview.totalOccupiedSlots / overview.totalCapacity) * 100)
      : 0

  const methodChartData = revenue.byMethod.map((m) => ({
    name: m.method.replace('_', ' ').replace('mobile money', 'MM'),
    amount: Number(m.total),
    count: m.count,
  }))

  const typeChartData = revenue.byType.map((t) => ({
    name: t.type.charAt(0).toUpperCase() + t.type.slice(1),
    value: Number(t.total),
  }))

  return (
    <div className="space-y-6">
      {/* Overview stats */}
      <section>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Platform Overview
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Universities"
            value={overview.totalUniversities}
            icon={Building2}
            iconBg="bg-blue-100"
            iconColor="text-blue-600"
          />
          <StatCard
            label="Landlords"
            value={overview.totalLandlords}
            icon={Home}
            iconBg="bg-orange-100"
            iconColor="text-orange-600"
          />
          <StatCard
            label="Students"
            value={overview.totalStudents}
            icon={GraduationCap}
            iconBg="bg-purple-100"
            iconColor="text-purple-600"
          />
          <StatCard
            label="Hostels"
            value={overview.totalHostels}
            icon={Hotel}
            iconBg="bg-primary-100"
            iconColor="text-primary-600"
          />
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Rooms"
          value={overview.totalRooms}
          icon={BedDouble}
          iconBg="bg-teal-100"
          iconColor="text-teal-600"
        />
        <StatCard
          label="Active Bookings"
          value={overview.totalActiveBookings}
          icon={CheckCircle2}
          iconBg="bg-primary-100"
          iconColor="text-primary-600"
        />
        <StatCard
          label="Terminated Bookings"
          value={overview.totalTerminatedBookings}
          icon={XCircle}
          iconBg="bg-red-100"
          iconColor="text-red-500"
        />
        <StatCard
          label="Suspended Users"
          value={overview.suspendedUsers}
          icon={UserX}
          iconBg="bg-yellow-100"
          iconColor="text-yellow-600"
        />
      </div>

      {/* Occupancy */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-primary-600" />
            Room Occupancy
          </h3>
          <span className="text-lg font-bold text-primary-700">{occupancyRate}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-primary-600 h-3 rounded-full transition-all"
            style={{ width: `${occupancyRate}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1.5">
          <span>{overview.totalOccupiedSlots} occupied</span>
          <span>{overview.totalCapacity} total capacity</span>
        </div>
      </div>

      {/* Revenue + Recent Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue summary */}
        <div className="card p-5 lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary-600" />
            Revenue Overview
          </h3>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary-50 rounded-xl">
              <p className="text-xl font-bold text-primary-700">
                {formatCurrency(Number(revenue.totalRevenue))}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">Total Revenue</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <p className="text-xl font-bold text-green-700">{revenue.successfulPayments}</p>
              <p className="text-xs text-gray-500 mt-0.5">Successful</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <p className="text-xl font-bold text-red-600">{revenue.failedPayments}</p>
              <p className="text-xs text-gray-500 mt-0.5">Failed</p>
            </div>
          </div>

          {/* Payment method bar chart */}
          {methodChartData.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5" /> By Payment Method
              </p>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={methodChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(value: number) => [formatCurrency(value), 'Amount']}
                  />
                  <Bar dataKey="amount" fill="#16a34a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Payment type pie chart */}
          {typeChartData.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-1.5">
                <Banknote className="w-3.5 h-3.5" /> By Payment Type
              </p>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie
                    data={typeChartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={55}
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${((percent as number) * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {typeChartData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend iconSize={10} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Recent registrations */}
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-primary-600" />
            New Registrations
          </h3>
          <p className="text-xs text-gray-500">Last {recentRegistrations.windowDays} days</p>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-700">Universities</span>
              </div>
              <span className="text-lg font-bold text-blue-700">
                {recentRegistrations.newUniversities}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2.5">
                <Home className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-700">Landlords</span>
              </div>
              <span className="text-lg font-bold text-orange-700">
                {recentRegistrations.newLandlords}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-700">Students</span>
              </div>
              <span className="text-lg font-bold text-purple-700">
                {recentRegistrations.newStudents}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* University breakdown */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-primary-600" />
          <h3 className="font-semibold text-gray-900">University Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  University
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Landlords
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Students
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Hostels
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Rooms
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Occupancy
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {universities.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-400 text-sm">
                    No universities yet
                  </td>
                </tr>
              )}
              {universities.map((u) => (
                <tr key={u.universityId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{u.universityName}</td>
                  <td className="px-4 py-4 text-center">
                    <span
                      className={
                        u.type === 'government'
                          ? 'badge-blue'
                          : 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800'
                      }
                    >
                      {u.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center text-gray-700">{u.landlordCount}</td>
                  <td className="px-4 py-4 text-center text-gray-700">{u.studentCount}</td>
                  <td className="px-4 py-4 text-center text-gray-700">{u.hostelCount}</td>
                  <td className="px-4 py-4 text-center text-gray-700">{u.totalRooms}</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-primary-600 h-1.5 rounded-full"
                          style={{ width: `${u.occupancyRate}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600 w-10 text-left">
                        {u.occupancyRate}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
