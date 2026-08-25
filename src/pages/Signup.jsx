import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import PasswordInput from '../components/auth/PasswordInput'
import SocialButtons from '../components/auth/SocialButtons'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import useAuth from '../hooks/useAuth'

const Signup = () => {
  const navigate = useNavigate()
  const { signup, isAuthenticated } = useAuth()

  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  })

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: '',
      form: '',
    }))
  }

  const validate = () => {
    const newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = 'Name is required.'
    } else if (form.name.trim().length < 2) {
      newErrors.name = 'Name must contain at least 2 characters.'
    }

    if (!form.username.trim()) {
      newErrors.username = 'Username is required.'
    } else if (!/^[a-zA-Z0-9_]+$/.test(form.username)) {
      newErrors.username =
        'Username can only contain letters, numbers and underscores.'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }

    if (!form.password) {
      newErrors.password = 'Password is required.'
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.'
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.'
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.'
    }

    if (!form.terms) {
      newErrors.terms = 'You must accept the terms to continue.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!validate()) return

    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 900))

    const result = signup(
      form.name,
      form.username,
      form.email,
      form.password,
    )

    setLoading(false)

    if (!result.success) {
      setErrors({
        form: result.message,
      })

      return
    }

    navigate('/', { replace: true })
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join Pixora and start sharing your world."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errors.form && (
          <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {errors.form}
          </div>
        )}

        <Input
          label="Full name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          error={errors.name}
          required
        />

        <Input
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="yourusername"
          error={errors.username}
          required
        />

        <Input
          label="Email address"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          error={errors.email}
          required
        />

        <PasswordInput
          label="Password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a password"
          error={errors.password}
          required
        />

        <PasswordInput
          label="Confirm password"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat your password"
          error={errors.confirmPassword}
          required
        />

        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />

            <span className="text-xs leading-5 text-slate-500">
              I agree to Pixora's{' '}
              <button
                type="button"
                className="font-semibold text-violet-600"
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                className="font-semibold text-violet-600"
              >
                Privacy Policy
              </button>
            </span>
          </label>

          {errors.terms && (
            <p className="mt-1.5 text-xs font-medium text-red-500">
              {errors.terms}
            </p>
          )}
        </div>

        <Button
          type="submit"
          loading={loading}
          className="mt-2 w-full"
        >
          Create account
        </Button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />

        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Or sign up with
        </span>

        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <SocialButtons />

      <p className="mt-7 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-violet-600 hover:text-violet-700"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}

export default Signup