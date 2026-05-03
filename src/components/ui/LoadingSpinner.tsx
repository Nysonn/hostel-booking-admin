import { Loader2 } from 'lucide-react'

interface LoadingSpinnerProps {
  message?: string
  fullPage?: boolean
}

export default function LoadingSpinner({ message = 'Loading...', fullPage }: LoadingSpinnerProps) {
  if (fullPage) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3 text-gray-500">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
        <p className="text-sm">{message}</p>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-12 gap-2 text-gray-500">
      <Loader2 className="w-5 h-5 animate-spin text-primary-600" />
      <span className="text-sm">{message}</span>
    </div>
  )
}
