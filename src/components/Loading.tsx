
const Loading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-white/10 bg-slate-900/70 px-8 py-12 shadow-2xl shadow-indigo-500/10">

        {/* Animated Loader */}
        <div className="relative flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-slate-700 border-t-indigo-500 border-r-purple-500" />

          <div className="h-12 w-12 animate-pulse rounded-full 'bg-linear-to-br' from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30" />
        </div>

        {/* Loading Text */}
        <h2 className="mt-8 text-xl font-bold tracking-wide text-white">
          Loading<span className="animate-pulse text-indigo-400">...</span>
        </h2>

        <p className="mt-2 text-center text-sm text-slate-400">
          Please wait while we prepare everything for you.
        </p>

        {/* Progress Bar */}
        <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
          <div className="h-full w-1/2 animate-[loading_1.8s_ease-in-out_infinite] rounded-full 'bg-linear-to-r' from-indigo-500 via-purple-500 to-pink-500" />
        </div>

        <span className="mt-4 text-xs font-medium tracking-widest text-slate-500">
          PLEASE WAIT
        </span>

      </div>
    </div>
  );
};

export default Loading;
