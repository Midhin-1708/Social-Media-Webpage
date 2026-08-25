import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import Input from '../components/common/Input'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')

    if (!email.trim()) {
      setError('Email address is required.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 900))

    setLoading(false)
    setSent(true)
  }

  if (sent) {
    return (
      <AuthLayout
        title="Check your inbox"
        subtitle="We've sent password reset instructions to your email."
      >
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 className="h-7 w-7 text-emerald-600" />
          </div>

          <h3 className="mt-4 text-lg font-bold text-slate-900">
            Email sent
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            If an account exists for{' '}
            <strong>{email}</strong>, you'll receive a password reset
            link shortly.
          </p>
        </div>

        <Link
          to="/login"
          className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-semibold text-white transition hover:bg-violet-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you instructions to reset your password."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setError('')
          }}
          placeholder="you@example.com"
          error={error}
          required
        />

        <Button
          type="submit"
          loading={loading}
          className="w-full"
        >
          Send reset link
        </Button>
      </form>

      <Link
        to="/login"
        className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 hover:text-violet-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>
    </AuthLayout>
  )
}

export default ForgotPassword