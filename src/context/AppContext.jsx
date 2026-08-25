import { createContext, useState } from 'react'
import { posts as initialPosts } from '../data/posts'
import { stories as initialStories } from '../data/stories'
import { messages as initialMessages } from '../data/messages'
import { notifications as initialNotifications } from '../data/notifications'

export const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [posts, setPosts] = useState(() => {
    const stored = localStorage.getItem('pixora_posts')
    return stored ? JSON.parse(stored) : initialPosts
  })

  const [stories] = useState(initialStories)

  const [messages, setMessages] = useState(() => {
    const stored = localStorage.getItem('pixora_messages')
    return stored ? JSON.parse(stored) : initialMessages
  })

  const [notifications, setNotifications] = useState(initialNotifications)

  const [savedPosts, setSavedPosts] = useState(() => {
    const stored = localStorage.getItem('pixora_saved_posts')
    return stored ? JSON.parse(stored) : []
  })

  const createPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      likes: 0,
      comments: [],
      liked: false,
      saved: false,
      createdAt: 'Just now',
    }

    const updatedPosts = [newPost, ...posts]

    setPosts(updatedPosts)
    localStorage.setItem('pixora_posts', JSON.stringify(updatedPosts))
  }

  const toggleLike = (postId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id !== postId) return post

      return {
        ...post,
        liked: !post.liked,
        likes: post.liked ? post.likes - 1 : post.likes + 1,
      }
    })

    setPosts(updatedPosts)
    localStorage.setItem('pixora_posts', JSON.stringify(updatedPosts))
  }

  const addComment = (postId, comment) => {
    const updatedPosts = posts.map((post) => {
      if (post.id !== postId) return post

      return {
        ...post,
        comments: [...post.comments, comment],
      }
    })

    setPosts(updatedPosts)
    localStorage.setItem('pixora_posts', JSON.stringify(updatedPosts))
  }

  const toggleSave = (postId) => {
    const post = posts.find((item) => item.id === postId)

    if (!post) return

    const exists = savedPosts.some((item) => item.id === postId)

    const updatedSaved = exists
      ? savedPosts.filter((item) => item.id !== postId)
      : [...savedPosts, post]

    const updatedPosts = posts.map((item) =>
      item.id === postId
        ? {
            ...item,
            saved: !exists,
          }
        : item,
    )

    setSavedPosts(updatedSaved)
    setPosts(updatedPosts)

    localStorage.setItem(
      'pixora_saved_posts',
      JSON.stringify(updatedSaved),
    )

    localStorage.setItem('pixora_posts', JSON.stringify(updatedPosts))
  }

  const sendMessage = (userId, text) => {
    if (!text.trim()) return

    const newMessage = {
      id: Date.now(),
      sender: 'me',
      text,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }

    const updatedMessages = messages.map((chat) => {
      if (chat.userId !== userId) return chat

      return {
        ...chat,
        messages: [...chat.messages, newMessage],
      }
    })

    setMessages(updatedMessages)
    localStorage.setItem(
      'pixora_messages',
      JSON.stringify(updatedMessages),
    )
  }

  const markNotificationRead = (notificationId) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId
          ? {
              ...notification,
              read: true,
            }
          : notification,
      ),
    )
  }

  return (
    <AppContext.Provider
      value={{
        posts,
        stories,
        messages,
        notifications,
        savedPosts,
        createPost,
        toggleLike,
        addComment,
        toggleSave,
        sendMessage,
        markNotificationRead,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}