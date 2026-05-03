interface SkeletonProps {
  className?: string
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded-md ${className}`} />
  )
}

// ─── A full table-row skeleton ─────────────────────────────────────────────
interface TableSkeletonProps {
  rows?: number
  cols: number
}

export function TableSkeleton({ rows = 6, cols }: TableSkeletonProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {Array.from({ length: cols }).map((_, i) => (
              <th key={i} className="px-6 py-3">
                <Skeleton className="h-3 w-24 rounded" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              {Array.from({ length: cols }).map((_, c) => (
                <td key={c} className="px-6 py-4">
                  <Skeleton
                    className={`h-4 rounded ${c === 0 ? 'w-36' : c === cols - 1 ? 'w-16' : 'w-24'}`}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Stat card skeleton ────────────────────────────────────────────────────
export function StatCardSkeleton() {
  return (
    <div className="card p-5 flex items-start gap-4">
      <Skeleton className="w-11 h-11 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-2 pt-1">
        <Skeleton className="h-6 w-16 rounded" />
        <Skeleton className="h-3 w-28 rounded" />
      </div>
    </div>
  )
}

// ─── Dashboard skeleton ────────────────────────────────────────────────────
export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Section label */}
      <section>
        <Skeleton className="h-3 w-36 rounded mb-3" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
      </div>

      {/* Occupancy bar */}
      <div className="card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-32 rounded" />
          <Skeleton className="h-5 w-12 rounded" />
        </div>
        <Skeleton className="h-3 w-full rounded-full" />
        <div className="flex justify-between">
          <Skeleton className="h-3 w-24 rounded" />
          <Skeleton className="h-3 w-24 rounded" />
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-5 lg:col-span-2 space-y-4">
          <Skeleton className="h-4 w-40 rounded" />
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-xl space-y-2">
                <Skeleton className="h-6 w-20 rounded mx-auto" />
                <Skeleton className="h-3 w-16 rounded mx-auto" />
              </div>
            ))}
          </div>
          <Skeleton className="h-32 w-full rounded-lg" />
          <Skeleton className="h-36 w-full rounded-lg" />
        </div>

        <div className="card p-5 space-y-4">
          <Skeleton className="h-4 w-36 rounded" />
          <Skeleton className="h-3 w-20 rounded" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <Skeleton className="h-4 w-24 rounded" />
              <Skeleton className="h-6 w-8 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <Skeleton className="h-4 w-44 rounded" />
        </div>
        <TableSkeleton rows={4} cols={7} />
      </div>
    </div>
  )
}
