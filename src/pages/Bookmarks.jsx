import {
  Bookmark,
  Heart,
  Search,
  Trash2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { posts } from '../data/posts'
import { users } from '../data/users'

const categories = [
  'All',
  'Photography',
  'Travel',
  'Food',
  'Fashion',
  'Lifestyle',
]

const Bookmarks = () => {
  const [savedPosts, setSavedPosts] = useState(
    posts.slice(0, 8).map((post) => post.id),
  )

  const [likedPosts, setLikedPosts] = useState([])
  const [activeCategory, setActiveCategory] =
    useState('All')
  const [search, setSearch] = useState('')

  const savedPostData = useMemo(() => {
    const query = search.trim().toLowerCase()

    return posts.filter((post) => {
      const isSaved = savedPosts.includes(post.id)

      const matchesCategory =
        activeCategory === 'All' ||
        post.category === activeCategory

      const postUser = users.find(
        (user) => user.id === post.userId,
      )

      const matchesSearch =
        !query ||
        post.caption?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query) ||
        postUser?.name
          ?.toLowerCase()
          .includes(query)

      return (
        isSaved &&
        matchesCategory &&
        matchesSearch
      )
    })
  }, [savedPosts, activeCategory, search])

  const removeBookmark = (postId) => {
    setSavedPosts((current) =>
      current.filter((id) => id !== postId),
    )
  }

  const toggleLike = (postId) => {
    setLikedPosts((current) =>
      current.includes(postId)
        ? current.filter((id) => id !== postId)
        : [...current, postId],
    )
  }

  return (
    <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Bookmark
                  className="h-5 w-5"
                  fill="currentColor"
                />
              </div>

              <span className="text-sm font-semibold text-violet-600">
                Your Collection
              </span>
            </div>

            <h1
              className="text-2xl font-bold text-slate-900 sm:text-3xl"
              style={{
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              Saved Posts
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Keep your favorite Pixora moments in one
              place.
            </p>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search saved posts..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"
            />
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="scrollbar-hide flex min-w-0 gap-2 overflow-x-auto pb-1">
            {categories.map((category) => {
              const active =
                activeCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <span className="hidden shrink-0 text-xs font-medium text-slate-400 sm:block">
            {savedPostData.length}{' '}
            {savedPostData.length === 1
              ? 'saved post'
              : 'saved posts'}
          </span>
        </div>

        {savedPostData.length > 0 ? (
          <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {savedPostData.map((post) => {
              const postUser = users.find(
                (user) => user.id === post.userId,
              )

              const isLiked = likedPosts.includes(
                post.id,
              )

              return (
                <article
                  key={post.id}
                  className="group relative overflow-hidden rounded-2xl bg-slate-100"
                >
                  <div className="relative aspect-square w-full">
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                    <div className="absolute left-3 top-3">
                      <span className="rounded-lg bg-black/30 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur">
                        {post.category}
                      </span>
                    </div>

                    <div className="absolute right-3 top-3">
                      <button
                        type="button"
                        onClick={() =>
                          removeBookmark(post.id)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-violet-600 opacity-100 shadow-sm backdrop-blur transition hover:bg-white hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
                        aria-label="Remove bookmark"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 translate-y-3 p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="flex items-end justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          {postUser && (
                            <img
                              src={postUser.avatar}
                              alt={postUser.name}
                              className="h-8 w-8 shrink-0 rounded-full border border-white object-cover"
                            />
                          )}

                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-white">
                              {postUser?.name}
                            </p>

                            <p className="truncate text-[10px] text-white/70">
                              {post.createdAt}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            toggleLike(post.id)
                          }
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full backdrop-blur transition ${
                            isLiked
                              ? 'bg-white text-red-500'
                              : 'bg-black/30 text-white hover:bg-white hover:text-red-500'
                          }`}
                        >
                          <Heart
                            className="h-4 w-4"
                            fill={
                              isLiked
                                ? 'currentColor'
                                : 'none'
                            }
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="flex min-h-[450px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-6">
            <div className="max-w-md text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <Bookmark className="h-7 w-7" />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900">
                Your collection is empty
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {search || activeCategory !== 'All'
                  ? 'No saved posts match your current filters.'
                  : 'Save posts you love and they will appear here for you to revisit anytime.'}
              </p>

              {(search ||
                activeCategory !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setActiveCategory('All')
                  }}
                  className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-violet-700"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        )}

        {savedPostData.length > 0 && (
          <p className="py-7 text-center text-xs text-slate-400">
            Your saved posts are private and only visible
            to you.
          </p>
        )}
      </div>
    </div>
  )
}

export default Bookmarks