import {
  ArrowLeft,
  Image,
  MoreVertical,
  Search,
  Send,
  Smile,
  Video,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { messages } from '../data/messages'
import { users } from '../data/users'
import useAuth from '../hooks/useAuth'

const Messages = () => {
  const { user } = useAuth()

  const [selectedUserId, setSelectedUserId] = useState(null)
  const [search, setSearch] = useState('')
  const [messageText, setMessageText] = useState('')
  const [localMessages, setLocalMessages] = useState(messages)

  const conversations = useMemo(() => {
    return users
      .filter((item) => item.id !== user?.id)
      .map((item) => {
        const userMessages = localMessages.filter(
          (message) =>
            (message.senderId === user?.id &&
              message.receiverId === item.id) ||
            (message.senderId === item.id &&
              message.receiverId === user?.id),
        )

        const lastMessage =
          userMessages[userMessages.length - 1]

        return {
          ...item,
          lastMessage: lastMessage?.text || 'Start a conversation',
          lastTime: lastMessage?.createdAt || '',
          unread: 0,
        }
      })
      .filter((item) => {
        const query = search.trim().toLowerCase()

        return (
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.username.toLowerCase().includes(query)
        )
      })
  }, [localMessages, search, user?.id])

  const selectedUser = users.find(
    (item) => item.id === selectedUserId,
  )

  const activeMessages = useMemo(() => {
    if (!selectedUserId || !user?.id) {
      return []
    }

    return localMessages.filter(
      (message) =>
        (message.senderId === user.id &&
          message.receiverId === selectedUserId) ||
        (message.senderId === selectedUserId &&
          message.receiverId === user.id),
    )
  }, [localMessages, selectedUserId, user?.id])

  const sendMessage = (event) => {
    event.preventDefault()

    const text = messageText.trim()

    if (!text || !selectedUserId || !user?.id) {
      return
    }

    const newMessage = {
      id: Date.now(),
      senderId: user.id,
      receiverId: selectedUserId,
      text,
      createdAt: 'Now',
    }

    setLocalMessages((current) => [
      ...current,
      newMessage,
    ])

    setMessageText('')
  }

  return (
    <div className="w-full px-3 py-4 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex h-[calc(100vh-110px)] min-h-[600px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div
            className={`w-full shrink-0 border-r border-slate-200 bg-white md:w-[340px] lg:w-[380px] ${
              selectedUser
                ? 'hidden md:block'
                : 'block'
            }`}
          >
            <div className="border-b border-slate-100 px-5 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <h1
                    className="text-xl font-bold text-slate-900"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                    }}
                  >
                    Messages
                  </h1>

                  <p className="mt-1 text-xs text-slate-400">
                    Connect with your people
                  </p>
                </div>

                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition hover:bg-violet-100"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-5">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search messages..."
                  className="h-11 w-full rounded-xl bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100"
                />
              </div>
            </div>

            <div className="scrollbar-hide h-[calc(100%-145px)] overflow-y-auto">
              {conversations.length > 0 ? (
                conversations.map((conversation) => {
                  const active =
                    selectedUserId === conversation.id

                  return (
                    <button
                      key={conversation.id}
                      type="button"
                      onClick={() =>
                        setSelectedUserId(conversation.id)
                      }
                      className={`flex w-full items-center gap-3 px-5 py-3.5 text-left transition ${
                        active
                          ? 'bg-violet-50'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="relative shrink-0">
                        <img
                          src={conversation.avatar}
                          alt={conversation.name}
                          className="h-12 w-12 rounded-full object-cover"
                        />

                        {conversation.isOnline && (
                          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`truncate text-sm ${
                              active
                                ? 'font-bold text-violet-700'
                                : 'font-semibold text-slate-900'
                            }`}
                          >
                            {conversation.name}
                          </p>

                          <span className="shrink-0 text-[10px] text-slate-400">
                            {conversation.lastTime}
                          </span>
                        </div>

                        <p className="mt-1 truncate text-xs text-slate-400">
                          {conversation.lastMessage}
                        </p>
                      </div>
                    </button>
                  )
                })
              ) : (
                <div className="px-5 py-10 text-center">
                  <p className="text-sm font-semibold text-slate-700">
                    No conversations found
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Try another name.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div
            className={`flex min-w-0 flex-1 flex-col ${
              selectedUser
                ? 'flex'
                : 'hidden md:flex'
            }`}
          >
            {selectedUser ? (
              <>
                <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-4 sm:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedUserId(null)
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 md:hidden"
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </button>

                    <div className="relative shrink-0">
                      <img
                        src={selectedUser.avatar}
                        alt={selectedUser.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />

                      {selectedUser.isOnline && (
                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {selectedUser.name}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        {selectedUser.isOnline
                          ? 'Active now'
                          : `@${selectedUser.username}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="hidden h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 sm:flex"
                    >
                      <Video className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="scrollbar-hide flex-1 overflow-y-auto bg-slate-50/70 px-4 py-6 sm:px-6">
                  <div className="mx-auto flex max-w-3xl flex-col gap-3">
                    <div className="mb-4 text-center">
                      <span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-slate-400 shadow-sm">
                        Today
                      </span>
                    </div>

                    {activeMessages.length > 0 ? (
                      activeMessages.map((message) => {
                        const isMine =
                          message.senderId === user?.id

                        return (
                          <div
                            key={message.id}
                            className={`flex ${
                              isMine
                                ? 'justify-end'
                                : 'justify-start'
                            }`}
                          >
                            <div
                              className={`max-w-[78%] sm:max-w-[65%] ${
                                isMine
                                  ? 'items-end'
                                  : 'items-start'
                              } flex flex-col`}
                            >
                              <div
                                className={`rounded-2xl px-4 py-2.5 text-sm leading-6 ${
                                  isMine
                                    ? 'rounded-br-md bg-violet-600 text-white'
                                    : 'rounded-bl-md bg-white text-slate-700 shadow-sm'
                                }`}
                              >
                                {message.text}
                              </div>

                              <span className="mt-1 px-1 text-[10px] text-slate-400">
                                {message.createdAt}
                              </span>
                            </div>
                          </div>
                        )
                      })
                    ) : (
                      <div className="flex min-h-[300px] items-center justify-center">
                        <div className="text-center">
                          <img
                            src={selectedUser.avatar}
                            alt={selectedUser.name}
                            className="mx-auto h-16 w-16 rounded-full object-cover"
                          />

                          <h2 className="mt-4 text-sm font-bold text-slate-900">
                            Start a conversation with{' '}
                            {selectedUser.name}
                          </h2>

                          <p className="mt-1 text-xs text-slate-400">
                            Say hello and start chatting.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <form
                  onSubmit={sendMessage}
                  className="shrink-0 border-t border-slate-100 bg-white p-3 sm:p-4"
                >
                  <div className="mx-auto flex max-w-3xl items-center gap-2">
                    <button
                      type="button"
                      className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-violet-50 hover:text-violet-600 sm:flex"
                    >
                      <Image className="h-5 w-5" />
                    </button>

                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={messageText}
                        onChange={(event) =>
                          setMessageText(event.target.value)
                        }
                        placeholder="Write a message..."
                        className="h-11 w-full rounded-xl bg-slate-50 px-4 pr-11 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-2 focus:ring-violet-100"
                      />

                      <button
                        type="button"
                        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
                      >
                        <Smile className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={!messageText.trim()}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center bg-slate-50/70 px-6">
                <div className="max-w-sm text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                    <Send className="h-7 w-7" />
                  </div>

                  <h2
                    className="mt-5 text-xl font-bold text-slate-900"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                    }}
                  >
                    Your Messages
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Select a conversation and start connecting
                    with your Pixora friends.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Messages