const Header = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="glass-effect backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-4xl animate-float">🌤️</div>
            <h1 className="text-3xl font-bold text-white drop-shadow-lg">
              Weather<span className="text-yellow-300">Hub</span>
            </h1>
          </div>
          <nav className="flex gap-3">
            <button
              onClick={() => setCurrentPage('home')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                currentPage === 'home'
                  ? 'bg-white text-purple-600 shadow-lg shadow-white/30'
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              🏠 Home
            </button>
            <button
              onClick={() => setCurrentPage('favorites')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                currentPage === 'favorites'
                  ? 'bg-white text-purple-600 shadow-lg shadow-white/30'
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              ❤️ Favorites
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
