import { useLocation } from 'react-router-dom'
import { Bell } from 'lucide-react'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Platform overview and analytics' },
  '/users': { title: 'User Management', subtitle: 'Manage all platform users' },
  '/universities': { title: 'Universities', subtitle: 'Manage registered universities' },
  '/landlords': { title: 'Landlords', subtitle: 'View all registered landlords' },
  '/students': { title: 'Students', subtitle: 'View all registered students' },
}

export default function Header() {
  const { pathname } = useLocation()
  const page = pageTitles[pathname] ?? { title: 'Admin', subtitle: '' }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-lg font-bold text-gray-900">{page.title}</h1>
        {page.subtitle && <p className="text-sm text-gray-500 mt-0.5">{page.subtitle}</p>}
      </div>
      <button
        aria-label="Notifications"
        className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
      >
        <Bell className="w-5 h-5" />
      </button>
    </header>
  )
}
