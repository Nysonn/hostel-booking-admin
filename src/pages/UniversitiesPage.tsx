import { useState } from 'react'
import { Plus, Search, Building2, MapPin, Mail } from 'lucide-react'
import { useUniversities, useCreateUniversity } from '../hooks/useAdminApi'
import type { CreateUniversityForm } from '../types'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import { TableSkeleton } from '../components/ui/Skeleton'
import ErrorAlert from '../components/ui/ErrorAlert'
import EmptyState from '../components/ui/EmptyState'

const defaultForm: CreateUniversityForm = {
  university_name: '',
  location: '',
  type: 'government',
  email: '',
  password: '',
}

export default function UniversitiesPage() {
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState<CreateUniversityForm>(defaultForm)
  const [formError, setFormError] = useState<string | null>(null)

  const { data: universities, isLoading, isError, error, refetch } = useUniversities()
  const createMutation = useCreateUniversity()

  const filtered = (universities ?? []).filter(
    (u) =>
      !search.trim() ||
      u.universityName.toLowerCase().includes(search.toLowerCase()) ||
      u.location.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  )

  function handleChange(field: keyof CreateUniversityForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormError(null)

    if (form.password.length < 8) {
      setFormError('Password must be at least 8 characters.')
      return
    }

    createMutation.mutate(form, {
      onSuccess: () => {
        setForm(defaultForm)
        setIsModalOpen(false)
      },
      onError: (err) => {
        setFormError((err as Error).message)
      },
    })
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search universities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary flex-shrink-0">
          <Plus className="w-4 h-4" />
          Add University
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {isLoading && <TableSkeleton rows={5} cols={5} />}
        {isError && (
          <div className="p-4">
            <ErrorAlert message={(error as Error).message} onRetry={() => void refetch()} />
          </div>
        )}
        {!isLoading && !isError && (
          <>
            {filtered.length === 0 ? (
              <EmptyState
                icon={Building2}
                title="No universities found"
                description={
                  search
                    ? 'Try a different search term.'
                    : 'Add your first university to get started.'
                }
                action={
                  !search ? (
                    <button onClick={() => setIsModalOpen(true)} className="btn-primary">
                      <Plus className="w-4 h-4" />
                      Add University
                    </button>
                  ) : undefined
                }
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        University
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Created
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filtered.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                              <Building2 className="w-4 h-4 text-primary-600" />
                            </div>
                            <span className="font-medium text-gray-900">{u.universityName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                            {u.location}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5 text-gray-600">
                            <Mail className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" />
                            {u.email}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <Badge variant={u.type === 'government' ? 'blue' : 'purple'}>
                            {u.type}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 text-gray-500">
                          {new Date(u.createdAt).toLocaleDateString()}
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
          Showing {filtered.length} universit{filtered.length !== 1 ? 'ies' : 'y'}
        </p>
      )}

      {/* Create University Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setForm(defaultForm)
          setFormError(null)
        }}
        title="Add University"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">University Name</label>
            <input
              type="text"
              required
              value={form.university_name}
              onChange={(e) => handleChange('university_name', e.target.value)}
              className="input"
              placeholder="e.g. Makerere University"
            />
          </div>

          <div>
            <label className="label">Location</label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => handleChange('location', e.target.value)}
              className="input"
              placeholder="e.g. Kampala, Uganda"
            />
          </div>

          <div>
            <label className="label">Type</label>
            <select
              value={form.type}
              onChange={(e) => handleChange('type', e.target.value)}
              className="input"
            >
              <option value="government">Government</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div>
            <label className="label">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="input"
              placeholder="admin@university.edu"
            />
          </div>

          <div>
            <label className="label">Temporary Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
              className="input"
              placeholder="Minimum 8 characters"
              minLength={8}
            />
          </div>

          {formError && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {formError}
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false)
                setForm(defaultForm)
                setFormError(null)
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={createMutation.isPending} className="btn-primary">
              {createMutation.isPending ? 'Creating...' : 'Create University'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
