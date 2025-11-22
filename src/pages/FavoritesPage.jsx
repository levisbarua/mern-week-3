import { useWeather } from '../context/WeatherContext'
import WeatherCard from '../components/WeatherCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { useWeatherData } from '../hooks/useWeatherData'

const FavoriteCity = ({ city }) => {
  const { weather, loading } = useWeatherData(city.latitude, city.longitude)

  if (loading) return <LoadingSpinner />

  return <WeatherCard city={city} weatherData={weather} />
}

const FavoritesPage = () => {
  const { favorites } = useWeather()

  return (
    <div className="space-y-10">
      <div className="text-center space-y-4">
        <div className="inline-block">
          <h2 className="text-6xl font-extrabold text-white drop-shadow-2xl flex items-center gap-4">
            <span className="animate-pulse">❤️</span>
            Your Favorite Cities
            <span className="animate-pulse">❤️</span>
          </h2>
        </div>
        <p className="text-xl text-white/90 font-medium">
          Quick access to weather in your saved locations
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-block bg-white/20 backdrop-blur-md rounded-3xl px-12 py-16 border border-white/30 shadow-2xl max-w-lg">
            <div className="text-8xl mb-6 animate-pulse">💙</div>
            <p className="text-3xl font-bold text-white mb-3">No favorites yet!</p>
            <p className="text-xl text-white/80">
              Search for cities and click the heart icon to save them here
            </p>
            <div className="mt-8 flex items-center justify-center gap-2 text-white/70">
              <span className="text-2xl">👈</span>
              <span className="font-medium">Go to Home to add favorites</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map((city) => (
            <div key={city.id} className="animate-fade-in">
              <FavoriteCity city={city} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoritesPage
