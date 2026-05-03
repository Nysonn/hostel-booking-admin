import { useState } from 'react'
import { Search, GraduationCap, Mail, Hash } from 'lucide-react'
import { useStudents } from '../hooks/useAdminApi'
import Badge from '../components/ui/Badge'
import { TableSkeleton } from '../components/ui/Skeleton'
import ErrorAlert from '../components/ui/ErrorAlert'
import EmptyState from '../components/ui/EmptyState'

export default function StudentsPage() {
  const [search, setSearch] = useState('')

  const { data: students, isLoading, isError, error, refetch } = useStudents()

  const filtered = (students ?? []).filter(
    (s) =>
      !search.trim() ||
      s.surname.toLowerCase().includes(search.toLowerCase()) ||
      s.otherNames.toLowerCase().includes(search.toLowerCase()) ||
      s.studentEmail.toLowerCase().includes(search.toLowerCase()) ||
      s.registrationNumber.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-9"
        />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {isLoading && <TableSkeleton rows={7} cols={5} />}
        {isError && (
          <div className="p-4">
            <ErrorAlert message={(error as Error).message} onRetry={() => void refetch()} />
          </div>
        )}
        {!isLoading && !isError && (
          <>
            {filtered.length === 0 ? (
              <EmptyState
                icon={GraduationCap}
                title="No students found"
                description={search ? 'Try a different search term.' : 'No students registered yet.'}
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
                        Reg. Number
                      </th>
                      <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Gender
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Joined
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((s) => (
                      <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                              <GraduationCap className="w-4 h-4 text-purple-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {s.surname} {s.otherNames}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <Mail className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                            {s.studentEmail}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <Hash className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                            <code className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono text-gray-700">
                              {s.registrationNumber}
                            </code>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Badge variant={s.gender === 'male' ? 'blue' : 'purple'}>
                            {s.gender}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 text-gray-500">
                          {new Date(s.createdAt).toLocaleDateString()}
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
          Showing {filtered.length} student{filtered.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}
