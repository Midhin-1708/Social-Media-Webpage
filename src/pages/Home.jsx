import { Search } from 'lucide-react'
import { useContext, useMemo, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { users } from '../data/users'
import useAuth from '../hooks/useAuth'
import CreatePost from '../components/feed/CreatePost'
import PostCard from '../components/feed/PostCard'
import Stories from '../components/feed/Stories'
import SuggestedUsers from '../components/feed/SuggestedUsers'

const Home = () => {
  const { user } = useAuth()
  const { posts } = useContext(AppContext)

  const [search, setSearch] = useState('')

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) {
      return posts
    }

    return posts.filter((post) => {
      const postUser =
        post.userId === user?.id
          ? user
          : users.find((item) => item.id === post.userId)

      return (
        post.caption?.toLowerCase().includes(query) ||
        postUser?.name?.toLowerCase().includes(query) ||
        postUser?.username?.toLowerCase().includes(query)
      )
    })
  }, [posts, search, user])

  return (
    <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="mx-auto w-full max-w-2xl space-y-5 lg:mx-0 lg:max-w-none">
          <div className="w-full lg:hidden">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Pixora..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50"
              />
            </div>
          </div>

          <Stories />

          <CreatePost />

          {search && (
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700">
                Search results for "{search}"
              </p>

              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-xs font-semibold text-violet-600 hover:text-violet-700"
              >
                Clear
              </button>
            </div>
          )}

          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="w-full rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-50">
                <Search className="h-6 w-6 text-violet-600" />
              </div>

              <h2 className="mt-4 text-base font-bold text-slate-900">
                No posts found
              </h2>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                We couldn't find any posts matching your search.
                Try another name, username, or keyword.
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  Show all posts
                </button>
              )}
            </div>
          )}
        </main>

        <SuggestedUsers />
      </div>
    </div>
  )
}

export default Home