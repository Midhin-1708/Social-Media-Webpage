import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Trash2,
} from 'lucide-react'
import { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { users } from '../../data/users'
import useAuth from '../../hooks/useAuth'
import CommentSection from './CommentSection'

const PostCard = ({ post }) => {
  const { user } = useAuth()

  const {
    toggleLike,
    toggleSave,
    deletePost,
  } = useContext(AppContext)

  const [showComments, setShowComments] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  const postUser =
    post.userId === user?.id
      ? user
      : users.find((item) => item.id === post.userId)

  if (!postUser) {
    return null
  }

  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post?',
    )

    if (!confirmed) {
      return
    }

    deletePost(post.id)
    setShowMenu(false)
  }

  return (
    <article className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between p-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={postUser.avatar}
            alt={postUser.name}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              {postUser.name}
            </p>

            <p className="truncate text-xs text-slate-400">
              @{postUser.username} · {post.createdAt}
            </p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu((current) => !current)}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>

          {showMenu && (
            <>
              <button
                type="button"
                aria-label="Close menu"
                className="fixed inset-0 z-10 cursor-default"
                onClick={() => setShowMenu(false)}
              />

              <div className="absolute right-0 top-11 z-20 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
                {post.userId === user?.id && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-medium text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete post
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowMenu(false)}
                  className="flex w-full px-4 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Not interested
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {post.caption && (
        <div className="px-4 pb-3">
          <p className="text-sm leading-6 text-slate-700">
            {post.caption}
          </p>
        </div>
      )}

      {post.image && (
        <div className="w-full overflow-hidden bg-slate-100">
          <img
            src={post.image}
            alt={post.caption || 'Pixora post'}
            className="max-h-[650px] w-full object-cover"
          />
        </div>
      )}

      <div className="px-4 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => toggleLike(post.id)}
              aria-label={post.liked ? 'Unlike post' : 'Like post'}
              className={`rounded-xl p-2 transition ${
                post.liked
                  ? 'text-rose-500'
                  : 'text-slate-500 hover:bg-rose-50 hover:text-rose-500'
              }`}
            >
              <Heart
                className="h-5 w-5"
                fill={post.liked ? 'currentColor' : 'none'}
              />
            </button>

            <button
              type="button"
              onClick={() =>
                setShowComments((current) => !current)
              }
              aria-label="Comments"
              className="rounded-xl p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
            >
              <MessageCircle className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Share post"
              className="rounded-xl p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleSave(post.id)}
            aria-label={post.saved ? 'Unsave post' : 'Save post'}
            className={`rounded-xl p-2 transition ${
              post.saved
                ? 'text-violet-600'
                : 'text-slate-500 hover:bg-violet-50 hover:text-violet-600'
            }`}
          >
            <Bookmark
              className="h-5 w-5"
              fill={post.saved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <div className="pb-3">
          <p className="text-sm font-bold text-slate-900">
            {post.likes.toLocaleString()}{' '}
            {post.likes === 1 ? 'like' : 'likes'}
          </p>

          {post.comments?.length > 0 && !showComments && (
            <button
              type="button"
              onClick={() => setShowComments(true)}
              className="mt-1 text-sm text-slate-400 transition hover:text-slate-600"
            >
              View all {post.comments.length} comments
            </button>
          )}
        </div>
      </div>

      {showComments && <CommentSection post={post} />}
    </article>
  )
}

export default PostCard