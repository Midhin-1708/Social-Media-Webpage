import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { users } from '../../data/users'

const SuggestedUsers = () => {
  const [following, setFollowing] = useState([])

  const toggleFollow = (userId) => {
    setFollowing((current) =>
      current.includes(userId)
        ? current.filter((id) => id !== userId)
        : [...current, userId],
    )
  }

  return (
    <aside className="hidden w-full lg:block">
      <div className="sticky top-24 w-full rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            Suggested for you
          </h2>

          <button
            type="button"
            className="text-xs font-bold text-violet-600 transition hover:text-violet-700"
          >
            See all
          </button>
        </div>

        <div className="space-y-4">
          {users.slice(0, 6).map((suggestedUser) => {
            const isFollowing = following.includes(
              suggestedUser.id,
            )

            return (
              <div
                key={suggestedUser.id}
                className="flex min-w-0 items-center gap-3"
              >
                <img
                  src={suggestedUser.avatar}
                  alt={suggestedUser.name}
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {suggestedUser.name}
                  </p>

                  <p className="truncate text-xs text-slate-400">
                    @{suggestedUser.username}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    toggleFollow(suggestedUser.id)
                  }
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    isFollowing
                      ? 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      : 'bg-violet-50 text-violet-600 hover:bg-violet-100'
                  }`}
                >
                  {isFollowing ? (
                    'Following'
                  ) : (
                    <span className="flex items-center gap-1">
                      <UserPlus className="h-3.5 w-3.5" />
                      Follow
                    </span>
                  )}
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] leading-5 text-slate-400">
            <button type="button" className="hover:text-slate-600">
              About
            </button>

            <span>·</span>

            <button type="button" className="hover:text-slate-600">
              Help
            </button>

            <span>·</span>

            <button type="button" className="hover:text-slate-600">
              Privacy
            </button>

            <span>·</span>

            <button type="button" className="hover:text-slate-600">
              Terms
            </button>

            <span>·</span>

            <button type="button" className="hover:text-slate-600">
              Language
            </button>
          </div>

          <p className="mt-3 text-[11px] text-slate-400">
            © 2026 Pixora
          </p>
        </div>
      </div>
    </aside>
  )
}

export default SuggestedUsers