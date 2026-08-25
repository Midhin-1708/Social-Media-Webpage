import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useContext, useEffect } from 'react'
import { AppContext } from '../../context/AppContext'

const StoryViewer = ({ story, user, onClose }) => {
  const { markStorySeen } = useContext(AppContext)

  useEffect(() => {
    if (story) {
      markStorySeen(story.id)
    }
  }, [story, markStorySeen])

  if (!story || !user) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative h-[80vh] w-full max-w-md overflow-hidden rounded-2xl bg-slate-900">
        <img
          src={story.image}
          alt={`${user.name} story`}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-x-0 top-0 p-4">
          <div className="mb-4 h-1 overflow-hidden rounded-full bg-white/30">
            <div className="h-full w-1/2 rounded-full bg-white" />
          </div>

          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover"
            />

            <div>
              <p className="text-sm font-semibold text-white">
                {user.name}
              </p>

              <p className="text-xs text-white/70">
                @{user.username}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default StoryViewer