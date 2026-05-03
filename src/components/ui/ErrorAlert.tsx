interface ErrorAlertProps {
  message?: string
  onRetry?: () => void
}

export default function ErrorAlert({ message = 'Something went wrong.', onRetry }: ErrorAlertProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between gap-4">
      <p className="text-sm text-red-700">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm font-medium text-red-700 hover:text-red-900 underline underline-offset-2 flex-shrink-0"
        >
          Retry
        </button>
      )}
    </div>
  )
}
