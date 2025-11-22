import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import ForecastCard from '../components/ForecastCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { useWeatherData } from '../hooks/useWeatherData'

const HomePage = () => {
  const [selectedCity, setSelectedCity] = useState(null)
  const { weather, loading, error } = useWeatherData(
    selectedCity?.latitude,
    selectedCity?.longitude
  )

  return (
    <div className="space-y-10">
      <div className="text-center space-y-6">
        <div className="space-y-3">
          <h2 className="text-6xl font-extrabold text-white drop-shadow-2xl animate-fade-in">
            Discover Weather
            <span className="block text-yellow-300 mt-2">Anywhere, Anytime</span>
          </h2>
          <p className="text-xl text-white/90 font-medium max-w-2xl mx-auto">
            Get real-time weather updates and 7-day forecasts for any city worldwide 🌍
          </p>
        </div>
        <div className="flex justify-center pt-4">
          <SearchBar onSelectCity={setSelectedCity} />
        </div>
      </div>

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      {weather && selectedCity && (
        <div className="space-y-10 animate-fade-in">
          <div className="flex justify-center">
            <WeatherCard city={selectedCity} weatherData={weather} />
          </div>

          {weather.daily && (
            <div className="bg-gradient-to-br from-white/95 to-purple-50/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl">📅</span>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  7-Day Forecast
                </h3>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {weather.daily.time.map((date, index) => (
                  <ForecastCard
                    key={date}
                    date={date}
                    weatherCode={weather.daily.weather_code[index]}
                    maxTemp={weather.daily.temperature_2m_max[index]}
                    minTemp={weather.daily.temperature_2m_min[index]}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!selectedCity && !loading && (
        <div className="text-center py-20">
          <div className="inline-block bg-white/20 backdrop-blur-md rounded-3xl px-10 py-8 border border-white/30 shadow-2xl">
            <div className="text-7xl mb-4 animate-bounce">👆</div>
            <p className="text-2xl text-white font-bold">Search for a city to get started</p>
            <p className="text-white/80 mt-2">Try "London", "Tokyo", or "New York"</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage
