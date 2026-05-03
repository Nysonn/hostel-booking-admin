import { AlertTriangle } from 'lucide-react'

interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
  isDestructive?: boolean
  isPending?: boolean
}

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  isDestructive = false,
  isPending = false,
}: ConfirmDialogProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm z-10 p-6">
        <div className="flex items-start gap-4">
          <div
            className={`p-2.5 rounded-full flex-shrink-0 ${isDestructive ? 'bg-red-100' : 'bg-yellow-100'}`}
          >
            <AlertTriangle
              className={`w-5 h-5 ${isDestructive ? 'text-red-600' : 'text-yellow-600'}`}
            />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
            <p className="text-sm text-gray-600 mt-1">{message}</p>
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <button onClick={onClose} disabled={isPending} className="btn-secondary">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isPending}
            className={isDestructive ? 'btn-danger' : 'btn-primary'}
          >
            {isPending ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
