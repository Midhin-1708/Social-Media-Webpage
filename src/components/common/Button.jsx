const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
  onClick,
}) => {
  const variants = {
    primary:
      'bg-violet-600 text-white hover:bg-violet-700 shadow-sm shadow-violet-200',
    secondary:
      'bg-slate-100 text-slate-700 hover:bg-slate-200',
    outline:
      'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
    danger:
      'bg-red-50 text-red-600 hover:bg-red-100',
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}

      {children}
    </button>
  )
}

export default Button