const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-300 rounded-2xl px-6 py-4 shadow-lg transform hover:scale-105 transition-all">
      <div className="flex items-center gap-3">
        <span className="text-4xl">⚠️</span>
        <div>
          <p className="font-bold text-red-700 text-lg">Oops! Something went wrong</p>
          <p className="text-red-600">{message}</p>
        </div>
      </div>
    </div>
  )
}

export default ErrorMessage
