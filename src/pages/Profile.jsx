import {
  Bookmark,
  CalendarDays,
  Grid3X3,
  Heart,
  Link as LinkIcon,
  MapPin,
  MoreHorizontal,
  Settings,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../data/posts'
import useAuth from '../hooks/useAuth'

const Profile = () => {
  const { user } = useAuth()

  const [activeTab, setActiveTab] = useState('posts')
  const [likedPosts, setLikedPosts] = useState([])
  const [savedPosts, setSavedPosts] = useState([])

  const profilePosts = posts.filter(
    (post) => post.userId === user?.id,
  )

  const toggleLike = (postId) => {
    setLikedPosts((current) =>
      current.includes(postId)
        ? current.filter((id) => id !== postId)
        : [...current, postId],
    )
  }

  const toggleSave = (postId) => {
    setSavedPosts((current) =>
      current.includes(postId)
        ? current.filter((id) => id !== postId)
        : [...current, postId],
    )
  }

  const displayedPosts =
    activeTab === 'posts'
      ? profilePosts
      : profilePosts.filter((post) =>
          savedPosts.includes(post.id),
        )

  return (
    <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="relative h-36 w-full overflow-hidden bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-400 sm:h-48 lg:h-56">
            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute right-4 top-4">
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur transition hover:bg-white/30"
              >
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="px-5 pb-6 sm:px-8 sm:pb-8">
            <div className="-mt-12 flex flex-col items-center sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="relative">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md sm:h-32 sm:w-32"
                />

                <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-white bg-emerald-500" />
              </div>

              <div className="mt-4 flex items-center gap-2 sm:mb-1 sm:mt-0">
                <button
                  type="button"
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-violet-700"
                >
                  Edit Profile
                </button>

                <Link
                  to="/settings"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50"
                >
                  <Settings className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-5 text-center sm:text-left">
              <h1
                className="text-2xl font-bold text-slate-900"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                {user?.name || 'Midhin Kumar'}
              </h1>

              <p className="mt-1 text-sm font-medium text-violet-600">
                @{user?.username || 'midhin'}
              </p>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:mx-0">
                {user?.bio ||
                  'Creating memories, sharing moments and enjoying life one post at a time. ✨'}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 sm:justify-start">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-violet-500" />
                  Tamil Nadu, India
                </span>

                <span className="flex items-center gap-1.5">
                  <LinkIcon className="h-3.5 w-3.5 text-violet-500" />
                  pixora.social
                </span>

                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-violet-500" />
                  Joined August 2026
                </span>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-3 divide-x divide-slate-100 rounded-2xl border border-slate-100 bg-slate-50">
              <div className="px-2 py-4 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {profilePosts.length || 12}
                </p>

                <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400 sm:text-xs">
                  Posts
                </p>
              </div>

              <div className="px-2 py-4 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {user?.followers || '1.8K'}
                </p>

                <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400 sm:text-xs">
                  Followers
                </p>
              </div>

              <div className="px-2 py-4 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {user?.following || '342'}
                </p>

                <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400 sm:text-xs">
                  Following
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex border-b border-slate-100">
            <button
              type="button"
              onClick={() => setActiveTab('posts')}
              className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-4 text-xs font-bold transition sm:text-sm ${
                activeTab === 'posts'
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Grid3X3 className="h-4 w-4" />
              Posts
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`flex flex-1 items-center justify-center gap-2 border-b-2 py-4 text-xs font-bold transition sm:text-sm ${
                activeTab === 'saved'
                  ? 'border-violet-600 text-violet-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              Saved
            </button>
          </div>

          {displayedPosts.length > 0 ? (
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 sm:gap-2">
              {displayedPosts.map((post) => {
                const liked = likedPosts.includes(post.id)
                const saved = savedPosts.includes(post.id)

                return (
                  <div
                    key={post.id}
                    className="group relative aspect-square overflow-hidden bg-slate-100"
                  >
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/40" />

                    <div className="absolute inset-0 flex items-center justify-center gap-5 opacity-0 transition group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() =>
                          toggleLike(post.id)
                        }
                        className="flex items-center gap-1.5 text-white"
                      >
                        <Heart
                          className="h-5 w-5"
                          fill={
                            liked
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                        <span className="text-sm font-bold">
                          {post.likes +
                            (liked ? 1 : 0)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          toggleSave(post.id)
                        }
                        className="text-white"
                      >
                        <Bookmark
                          className="h-5 w-5"
                          fill={
                            saved
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex min-h-[350px] items-center justify-center px-6">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  {activeTab === 'saved' ? (
                    <Bookmark className="h-7 w-7" />
                  ) : (
                    <User className="h-7 w-7" />
                  )}
                </div>

                <h2 className="mt-5 text-lg font-bold text-slate-900">
                  {activeTab === 'saved'
                    ? 'No saved posts'
                    : 'No posts yet'}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  {activeTab === 'saved'
                    ? 'Posts you save will appear here.'
                    : 'Share your first moment with the Pixora community.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile