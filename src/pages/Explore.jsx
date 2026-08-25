import {
  Bookmark,
  Heart,
  Search,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { posts } from '../data/posts'

const categories = [
  'All',
  'Trending',
  'Photography',
  'Travel',
  'Food',
  'Fashion',
  'Lifestyle',
]

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [likedPosts, setLikedPosts] = useState([])
  const [savedPosts, setSavedPosts] = useState([])

  const explorePosts = useMemo(() => {
    const query = search.trim().toLowerCase()

    return posts.filter((post) => {
      const matchesSearch =
        !query ||
        post.caption?.toLowerCase().includes(query) ||
        post.category?.toLowerCase().includes(query)

      const matchesCategory =
        activeCategory === 'All' ||
        activeCategory === 'Trending' ||
        post.category === activeCategory

      return matchesSearch && matchesCategory
    })
  }, [activeCategory, search])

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

  return (
    <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Sparkles className="h-5 w-5" />
              </div>

              <span className="text-sm font-semibold text-violet-600">
                Discover
              </span>
            </div>

            <h1
              className="text-2xl font-bold text-slate-900 sm:text-3xl"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Explore Pixora
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Discover inspiring content from the Pixora community.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search posts..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"
            />
          </div>
        </div>

        <div className="scrollbar-hide mb-6 flex w-full gap-2 overflow-x-auto pb-1">
          {categories.map((category) => {
            const active = activeCategory === category

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {explorePosts.length > 0 ? (
          <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
            {explorePosts.map((post, index) => {
              const isLiked = likedPosts.includes(post.id)
              const isSaved = savedPosts.includes(post.id)

              return (
                <article
                  key={post.id}
                  className={`group relative overflow-hidden rounded-xl bg-slate-100 ${
                    index === 0
                      ? 'col-span-2 row-span-2'
                      : ''
                  }`}
                >
                  <div
                    className={`relative w-full ${
                      index === 0
                        ? 'aspect-square'
                        : 'aspect-square'
                    }`}
                  >
                    <img
                      src={post.image}
                      alt={post.caption || 'Explore post'}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 opacity-0 transition duration-300 group-hover:opacity-100" />

                    <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleLike(post.id)}
                          className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${
                            isLiked
                              ? 'bg-white text-rose-500'
                              : 'bg-black/30 text-white hover:bg-white hover:text-rose-500'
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

                        <span className="text-xs font-semibold text-white">
                          {post.likes || 0}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSave(post.id)}
                        className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition ${
                          isSaved
                            ? 'bg-white text-violet-600'
                            : 'bg-black/30 text-white hover:bg-white hover:text-violet-600'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={
                            isSaved
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="flex min-h-[400px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-6">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-50 text-violet-600">
                <Search className="h-6 w-6" />
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900">
                Nothing found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Try searching for something else or choose another category.
              </p>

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
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Explore