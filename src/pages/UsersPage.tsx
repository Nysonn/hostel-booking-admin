import { useState } from 'react'
import { Search, ShieldOff, ShieldCheck, Trash2, Users, Building2, Home, GraduationCap } from 'lucide-react'
import {
  useUsers,
  useSuspendUser,
  useUnsuspendUser,
  useDeleteUser,
} from '../hooks/useAdminApi'
import type { User, UserRole } from '../types'
import Badge from '../components/ui/Badge'
import { TableSkeleton } from '../components/ui/Skeleton'
import ErrorAlert from '../components/ui/ErrorAlert'
import EmptyState from '../components/ui/EmptyState'
import ConfirmDialog from '../components/ui/ConfirmDialog'

const ROLE_TABS: { label: string; value: UserRole | undefined; icon: typeof Users }[] = [
  { label: 'All', value: undefined, icon: Users },
  { label: 'Universities', value: 'university', icon: Building2 },
  { label: 'Landlords', value: 'landlord', icon: Home },
  { label: 'Students', value: 'student', icon: GraduationCap },
]

function getUserDisplayName(user: User): string {
  const p = user.profile
  if (!p) return '—'
  if ('universityName' in p) return p.universityName
  if ('fullName' in p) return p.fullName
  if ('surname' in p) return `${p.surname} ${p.otherNames}`
  return '—'
}

function getUserEmail(user: User): string {
  const p = user.profile
  if (!p) return '—'
  if ('email' in p) return p.email
  if ('studentEmail' in p) return p.studentEmail
  return '—'
}

function roleVariant(role: UserRole): 'blue' | 'green' | 'purple' {
  if (role === 'university') return 'blue'
  if (role === 'landlord') return 'green'
  return 'purple'
}

interface ActionState {
  userId: string
  type: 'suspend' | 'unsuspend' | 'delete'
  name: string
}

export default function UsersPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | undefined>(undefined)
  const [search, setSearch] = useState('')
  const [action, setAction] = useState<ActionState | null>(null)

  const { data: users, isLoading, isError, error, refetch } = useUsers(selectedRole)
  const suspendMutation = useSuspendUser()
  const unsuspendMutation = useUnsuspendUser()
  const deleteMutation = useDeleteUser()

  const filtered = (users ?? []).filter((u) => {
    if (!search.trim()) return true
    const name = getUserDisplayName(u).toLowerCase()
    const email = getUserEmail(u).toLowerCase()
    return name.includes(search.toLowerCase()) || email.includes(search.toLowerCase())
  })

  function openConfirm(userId: string, type: ActionState['type'], name: string) {
    setAction({ userId, type, name })
  }

  function handleConfirm() {
    if (!action) return
    const { userId, type } = action
    const mutation =
      type === 'suspend' ? suspendMutation : type === 'unsuspend' ? unsuspendMutation : deleteMutation
    mutation.mutate(userId, { onSuccess: () => setAction(null) })
  }

  const isPending =
    suspendMutation.isPending || unsuspendMutation.isPending || deleteMutation.isPending

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-xl w-fit">
        {ROLE_TABS.map(({ label, value, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setSelectedRole(value)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedRole === value
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-9"
        />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {isLoading && <TableSkeleton rows={7} cols={6} />}
        {isError && (
          <div className="p-4">
            <ErrorAlert message={(error as Error).message} onRetry={() => void refetch()} />
          </div>
        )}
        {!isLoading && !isError && (
          <>
            {filtered.length === 0 ? (
              <EmptyState
                icon={Users}
                title="No users found"
                description={search ? 'Try a different search term.' : 'No users in this category yet.'}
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
                      <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Joined
                      </th>
                      <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {getUserDisplayName(user)}
                        </td>
                        <td className="px-4 py-4 text-gray-600">{getUserEmail(user)}</td>
                        <td className="px-4 py-4 text-center">
                          <Badge variant={roleVariant(user.role as UserRole)}>
                            {user.role}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 text-center">
                          {user.isSuspended ? (
                            <Badge variant="red">Suspended</Badge>
                          ) : (
                            <Badge variant="green">Active</Badge>
                          )}
                        </td>
                        <td className="px-4 py-4 text-gray-500">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            {user.isSuspended ? (
                              <button
                                onClick={() =>
                                  openConfirm(user.id, 'unsuspend', getUserDisplayName(user))
                                }
                                title="Unsuspend"
                                className="p-1.5 rounded-lg text-primary-600 hover:bg-primary-50 transition-colors"
                              >
                                <ShieldCheck className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() =>
                                  openConfirm(user.id, 'suspend', getUserDisplayName(user))
                                }
                                title="Suspend"
                                className="p-1.5 rounded-lg text-yellow-600 hover:bg-yellow-50 transition-colors"
                              >
                                <ShieldOff className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() =>
                                openConfirm(user.id, 'delete', getUserDisplayName(user))
                              }
                              title="Delete"
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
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

      {/* Count */}
      {!isLoading && !isError && filtered.length > 0 && (
        <p className="text-xs text-gray-400">
          Showing {filtered.length} user{filtered.length !== 1 ? 's' : ''}
        </p>
      )}

      {/* Confirm dialog */}
      <ConfirmDialog
        isOpen={!!action}
        onClose={() => setAction(null)}
        onConfirm={handleConfirm}
        isPending={isPending}
        isDestructive={action?.type === 'delete'}
        title={
          action?.type === 'suspend'
            ? 'Suspend User'
            : action?.type === 'unsuspend'
              ? 'Reactivate User'
              : 'Delete User'
        }
        message={
          action?.type === 'suspend'
            ? `Are you sure you want to suspend "${action.name}"? They will lose access to the platform.`
            : action?.type === 'unsuspend'
              ? `Are you sure you want to reactivate "${action?.name}"?`
              : `Are you sure you want to permanently delete "${action?.name}"? This cannot be undone.`
        }
        confirmLabel={
          action?.type === 'suspend'
            ? 'Suspend'
            : action?.type === 'unsuspend'
              ? 'Reactivate'
              : 'Delete'
        }
      />
    </div>
  )
}
