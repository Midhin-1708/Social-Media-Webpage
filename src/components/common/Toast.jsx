import { CheckCircle2 } from 'lucide-react'

const Toast = ({ message, onClose }) => {
  if (!message) return null

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex max-w-sm items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-white shadow-xl">
      <CheckCircle2 className="h-5 w-5 text-emerald-400" />

      <p className="text-sm font-medium">{message}</p>

      <button
        onClick={onClose}
        className="ml-2 text-slate-400 hover:text-white"
      >
        ×
      </button>
    </div>
  )
}

export default Toast