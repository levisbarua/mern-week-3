import { getWeatherDescription, getWeatherIcon } from '../utils/weatherCodes'
import { useWeather } from '../context/WeatherContext'

const WeatherCard = ({ city, weatherData }) => {
  const { addFavorite, removeFavorite, isFavorite } = useWeather()
  const favorite = isFavorite(city.id)

  if (!weatherData || !weatherData.current) {
    return null
  }

  const { current } = weatherData
  const icon = getWeatherIcon(current.weather_code)
  const description = getWeatherDescription(current.weather_code)

  const handleFavoriteToggle = () => {
    if (favorite) {
      removeFavorite(city.id)
    } else {
      addFavorite(city)
    }
  }

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl p-8 w-full max-w-md transform hover:scale-105 transition-all duration-300 border border-white/50">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {city.name}
          </h2>
          <p className="text-gray-600 font-medium flex items-center gap-2 mt-1">
            <span>📍</span> {city.country}
          </p>
        </div>
        <button
          onClick={handleFavoriteToggle}
          className="text-4xl hover:scale-125 transition-transform duration-300 active:scale-95"
        >
          {favorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="text-center my-8 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
        <div className="relative">
          <div className="text-8xl mb-4 animate-float">{icon}</div>
          <div className="text-6xl font-bold bg-gradient-to-br from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            {Math.round(current.temperature_2m)}°C
          </div>
          <div className="text-2xl font-semibold text-gray-700">{description}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-4 transform hover:scale-105 transition-transform">
          <div className="text-sm text-blue-700 font-medium mb-1">🌡️ Feels Like</div>
          <div className="text-2xl font-bold text-blue-900">
            {Math.round(current.apparent_temperature)}°C
          </div>
        </div>
        <div className="bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl p-4 transform hover:scale-105 transition-transform">
          <div className="text-sm text-cyan-700 font-medium mb-1">💧 Humidity</div>
          <div className="text-2xl font-bold text-cyan-900">
            {current.relative_humidity_2m}%
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-4 transform hover:scale-105 transition-transform">
          <div className="text-sm text-purple-700 font-medium mb-1">💨 Wind Speed</div>
          <div className="text-2xl font-bold text-purple-900">
            {Math.round(current.wind_speed_10m)} km/h
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-2xl p-4 transform hover:scale-105 transition-transform">
          <div className="text-sm text-indigo-700 font-medium mb-1">🌧️ Rain</div>
          <div className="text-2xl font-bold text-indigo-900">
            {current.precipitation} mm
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
