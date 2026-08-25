import {
  Image as ImageIcon,
  Smile,
  Video,
  X,
} from 'lucide-react'
import { useContext, useRef, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import useAuth from '../../hooks/useAuth'

const CreatePost = () => {
  const { user } = useAuth()
  const { createPost } = useContext(AppContext)

  const fileInputRef = useRef(null)

  const [caption, setCaption] = useState('')
  const [image, setImage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleImageChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB.')
      return
    }

    const reader = new FileReader()

    reader.onloadend = () => {
      setImage(reader.result)
    }

    reader.readAsDataURL(file)
  }

  const handleSubmit = async () => {
    if (!caption.trim() && !image) {
      return
    }

    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 400))

    createPost({
      userId: user?.id,
      caption: caption.trim(),
      image,
    })

    setCaption('')
    setImage('')
    setLoading(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="p-4 sm:p-5">
        <div className="flex gap-3">
          <img
            src={user?.avatar}
            alt={user?.name || 'User'}
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />

          <div className="min-w-0 flex-1">
            <textarea
              value={caption}
              onChange={(event) =>
                setCaption(event.target.value)
              }
              placeholder={`What's on your mind${
                user?.name
                  ? `, ${user.name.split(' ')[0]}`
                  : ''
              }?`}
              rows={2}
              className="w-full resize-none rounded-xl border border-transparent bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-200 focus:bg-white focus:ring-4 focus:ring-violet-50"
            />

            {image && (
              <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-200">
                <img
                  src={image}
                  alt="Post preview"
                  className="max-h-[400px] w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => {
                    setImage('')

                    if (fileInputRef.current) {
                      fileInputRef.current.value = ''
                    }
                  }}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
                >
                  <ImageIcon className="h-4 w-4" />
                  <span>Photo</span>
                </button>

                <button
                  type="button"
                  className="hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-600 sm:flex"
                >
                  <Video className="h-4 w-4" />
                  <span>Video</span>
                </button>

                <button
                  type="button"
                  className="hidden items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-600 md:flex"
                >
                  <Smile className="h-4 w-4" />
                  <span>Feeling</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={
                  loading ||
                  (!caption.trim() && !image)
                }
                className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CreatePost