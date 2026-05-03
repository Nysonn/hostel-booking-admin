import { useState } from 'react'
import { Search, Home, Phone, Mail, User } from 'lucide-react'
import { useLandlords } from '../hooks/useAdminApi'
import Badge from '../components/ui/Badge'
import { TableSkeleton } from '../components/ui/Skeleton'
import ErrorAlert from '../components/ui/ErrorAlert'
import EmptyState from '../components/ui/EmptyState'

export default function LandlordsPage() {
  const [search, setSearch] = useState('')

  const { data: landlords, isLoading, isError, error, refetch } = useLandlords()

  const filtered = (landlords ?? []).filter(
    (l) =>
      !search.trim() ||
      l.fullName.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase()) ||
      l.landlordCode.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search landlords..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-9"
        />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {isLoading && <TableSkeleton rows={7} cols={7} />}
        {isError && (
          <div className="p-4">
            <ErrorAlert message={(error as Error).message} onRetry={() => void refetch()} />
          </div>
        )}
        {!isLoading && !isError && (
          <>
            {filtered.length === 0 ? (
              <EmptyState
                icon={Home}
                title="No landlords found"
                description={search ? 'Try a different search term.' : 'No landlords registered yet.'}
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Code
                      </th>
                      <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Gender
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        WhatsApp
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Marital Status
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Joined
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((l) => (
                      <tr key={l.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 text-orange-600" />
                            </div>
                            <span className="font-medium text-gray-900">{l.fullName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <Mail className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                            {l.email}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <code className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono text-gray-700">
                            {l.landlordCode}
                          </code>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Badge variant={l.gender === 'male' ? 'blue' : 'purple'}>
                            {l.gender}
                          </Badge>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <Phone className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                            {l.whatsappNumber}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-gray-600">{l.maritalStatus}</td>
                        <td className="px-4 py-4 text-gray-500">
                          {new Date(l.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {!isLoading && !isError && filtered.length > 0 && (
        <p className="text-xs text-gray-400">
          Showing {filtered.length} landlord{filtered.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}
