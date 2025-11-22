const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <div className="relative">
        <div className="animate-spin rounded-full h-20 w-20 border-4 border-white/30 border-t-white"></div>
        <div className="absolute inset-0 flex items-center justify-center text-3xl animate-pulse">
          ☀️
        </div>
      </div>
      <p className="mt-4 text-white font-semibold text-lg animate-pulse">Loading weather data...</p>
    </div>
  )
}

export default LoadingSpinner
