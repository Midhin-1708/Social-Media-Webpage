import { Plus } from 'lucide-react'
import { useContext } from 'react'
import { AppContext } from '../../context/AppContext'
import useAuth from '../../hooks/useAuth'
import { users } from '../../data/users'

const Stories = () => {
  const { user } = useAuth()
  const { stories } = useContext(AppContext)

  const getUser = (userId) => {
    if (userId === user?.id) {
      return user
    }

    return users.find((item) => item.id === userId)
  }

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-4">
      <div className="scrollbar-hide flex w-full gap-4 overflow-x-auto">
        <div className="group flex w-20 shrink-0 flex-col items-center gap-2">
          <div className="relative">
            <div className="h-[68px] w-[68px] rounded-full border-2 border-dashed border-violet-400 p-1">
              <img
                src={user?.avatar}
                alt={user?.name || 'Your story'}
                className="h-full w-full rounded-full object-cover"
              />
            </div>

            <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-violet-600 text-white">
              <Plus className="h-4 w-4" />
            </span>
          </div>

          <span className="w-full truncate text-center text-xs font-medium text-slate-600">
            Your story
          </span>
        </div>

        {stories?.map((story) => {
          const storyUser = getUser(story.userId)

          if (!storyUser) {
            return null
          }

          return (
            <div
              key={story.id}
              className="group flex w-20 shrink-0 flex-col items-center gap-2"
            >
              <div
                className={`h-[68px] w-[68px] rounded-full p-[2px] ${
                  story.seen
                    ? 'bg-slate-200'
                    : 'bg-gradient-to-tr from-orange-400 via-fuchsia-500 to-violet-600'
                }`}
              >
                <div className="h-full w-full rounded-full bg-white p-1">
                  <img
                    src={storyUser.avatar}
                    alt={storyUser.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              </div>

              <span className="w-full truncate text-center text-xs font-medium text-slate-600">
                {storyUser.name.split(' ')[0]}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Stories