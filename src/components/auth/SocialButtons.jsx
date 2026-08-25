const SocialButtons = () => {
  const handleSocialLogin = (provider) => {
    alert(`${provider} login will be connected to the backend later.`)
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => handleSocialLogin('Google')}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full text-sm font-bold text-red-500">
          G
        </span>

        Google
      </button>

      <button
        type="button"
        onClick={() => handleSocialLogin('GitHub')}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-900 text-[9px] font-bold text-white">
          GH
        </span>

        GitHub
      </button>
    </div>
  )
}

export default SocialButtons