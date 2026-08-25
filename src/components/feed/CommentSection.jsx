import { Send } from 'lucide-react'
import { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { users } from '../../data/users'
import useAuth from '../../hooks/useAuth'

const CommentSection = ({ post }) => {
  const { user } = useAuth()
  const { addComment } = useContext(AppContext)

  const [comment, setComment] = useState('')

  const getUser = (userId) => {
    if (userId === user?.id) {
      return user
    }

    return users.find((item) => item.id === userId)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!comment.trim()) {
      return
    }

    addComment(post.id, {
      id: Date.now(),
      userId: user.id,
      text: comment.trim(),
    })

    setComment('')
  }

  return (
    <div className="border-t border-slate-100 px-4 pb-4 pt-3">
      {post.comments?.length > 0 && (
        <div className="mb-4 space-y-3">
          {post.comments.slice(-3).map((item) => {
            const commentUser = getUser(item.userId)

            if (!commentUser) {
              return null
            }

            return (
              <div
                key={item.id}
                className="flex gap-3"
              >
                <img
                  src={commentUser.avatar}
                  alt={commentUser.name}
                  className="h-8 w-8 shrink-0 rounded-full object-cover"
                />

                <div className="min-w-0 rounded-xl bg-slate-50 px-3 py-2">
                  <p className="text-xs font-bold text-slate-900">
                    {commentUser.name}
                  </p>

                  <p className="mt-0.5 text-sm text-slate-600">
                    {item.text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3"
      >
        <img
          src={user?.avatar}
          alt={user?.name}
          className="h-8 w-8 shrink-0 rounded-full object-cover"
        />

        <div className="relative flex-1">
          <input
            type="text"
            value={comment}
            onChange={(event) =>
              setComment(event.target.value)
            }
            placeholder="Write a comment..."
            className="h-10 w-full rounded-xl bg-slate-50 px-4 pr-11 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-violet-100"
          />

          <button
            type="submit"
            disabled={!comment.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-violet-600 transition hover:bg-violet-50 disabled:opacity-30"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  )
}

export default CommentSection