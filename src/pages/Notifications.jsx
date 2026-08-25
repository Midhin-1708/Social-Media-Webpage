import {
  Bell,
  Check,
  CheckCheck,
  Heart,
  MessageCircle,
  UserPlus,
  AtSign,
  MoreHorizontal,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { notifications } from '../data/notifications'
import { users } from '../data/users'
import { posts } from '../data/posts'

const Notifications = () => {
  const [notificationList, setNotificationList] =
    useState(notifications)

  const getUser = (userId) => {
    return users.find((item) => item.id === userId)
  }

  const getPost = (postId) => {
    return posts.find((item) => item.id === postId)
  }

  const unreadCount = notificationList.filter(
    (item) => !item.read,
  ).length

  const todayNotifications = useMemo(
    () =>
      notificationList.filter(
        (item) => item.timeGroup === 'today',
      ),
    [notificationList],
  )

  const earlierNotifications = useMemo(
    () =>
      notificationList.filter(
        (item) => item.timeGroup !== 'today',
      ),
    [notificationList],
  )

  const markAsRead = (id) => {
    setNotificationList((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, read: true }
          : item,
      ),
    )
  }

  const markAllAsRead = () => {
    setNotificationList((current) =>
      current.map((item) => ({
        ...item,
        read: true,
      })),
    )
  }

  const getIcon = (type) => {
    if (type === 'like') {
      return (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-500">
          <Heart
            className="h-4 w-4"
            fill="currentColor"
          />
        </div>
      )
    }

    if (type === 'comment') {
      return (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-50 text-violet-600">
          <MessageCircle className="h-4 w-4" />
        </div>
      )
    }

    if (type === 'follow') {
      return (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <UserPlus className="h-4 w-4" />
        </div>
      )
    }

    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-600">
        <AtSign className="h-4 w-4" />
      </div>
    )
  }

  const renderNotification = (notification) => {
    const notificationUser = getUser(
      notification.userId,
    )

    const post = notification.postId
      ? getPost(notification.postId)
      : null

    if (!notificationUser) {
      return null
    }

    return (
      <div
        key={notification.id}
        className={`group relative flex w-full items-center gap-3 rounded-2xl p-3 transition sm:gap-4 sm:p-4 ${
          notification.read
            ? 'bg-white hover:bg-slate-50'
            : 'bg-violet-50/60 hover:bg-violet-50'
        }`}
        onClick={() => markAsRead(notification.id)}
      >
        <div className="relative shrink-0">
          <img
            src={notificationUser.avatar}
            alt={notificationUser.name}
            className="h-11 w-11 rounded-full object-cover sm:h-12 sm:w-12"
          />

          <div className="absolute -bottom-1 -right-1">
            {getIcon(notification.type)}
          </div>
        </div>

        <div className="min-w-0 flex-1 pr-2">
          <p className="text-sm leading-5 text-slate-700">
            <span className="font-bold text-slate-900">
              {notificationUser.name}
            </span>{' '}
            {notification.message}
          </p>

          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs text-slate-400">
              {notification.time}
            </span>

            {!notification.read && (
              <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            )}
          </div>
        </div>

        {post?.image && (
          <img
            src={post.image}
            alt=""
            className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14"
          />
        )}

        {notification.type === 'follow' && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              markAsRead(notification.id)
            }}
            className="hidden shrink-0 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-700 sm:block"
          >
            Follow back
          </button>
        )}

        {!notification.read && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-600 sm:right-3 sm:top-3" />
        )}

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            markAsRead(notification.id)
          }}
          className="absolute right-2 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-white text-slate-400 shadow-sm transition hover:text-violet-600 group-hover:flex"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
    )
  }

  return (
    <div className="w-full px-3 py-5 sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <Bell className="h-6 w-6" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1
                  className="text-xl font-bold text-slate-900 sm:text-2xl"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                  }}
                >
                  Notifications
                </h1>

                {unreadCount > 0 && (
                  <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-600">
                    {unreadCount} new
                  </span>
                )}
              </div>

              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Stay updated with everything happening on
                Pixora.
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
            >
              <CheckCheck className="h-4 w-4" />
              Mark all as read
            </button>
          )}

          {unreadCount === 0 && (
            <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-600">
              <Check className="h-4 w-4" />
              All caught up
            </div>
          )}
        </div>

        <div className="w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-3">
          {todayNotifications.length > 0 && (
            <section>
              <div className="px-3 pb-2 pt-3 sm:px-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Today
                </h2>
              </div>

              <div className="space-y-1">
                {todayNotifications.map(
                  renderNotification,
                )}
              </div>
            </section>
          )}

          {earlierNotifications.length > 0 && (
            <section className="mt-4">
              <div className="border-t border-slate-100 px-3 pb-2 pt-5 sm:px-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Earlier
                </h2>
              </div>

              <div className="space-y-1">
                {earlierNotifications.map(
                  renderNotification,
                )}
              </div>
            </section>
          )}

          {notificationList.length === 0 && (
            <div className="flex min-h-[400px] items-center justify-center px-6">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <Bell className="h-7 w-7" />
                </div>

                <h2 className="mt-5 text-lg font-bold text-slate-900">
                  No notifications yet
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
                  When people interact with your posts or
                  profile, you'll see their activity here.
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="py-6 text-center text-xs text-slate-400">
          You're all caught up with your Pixora activity.
        </p>
      </div>
    </div>
  )
}

export default Notifications