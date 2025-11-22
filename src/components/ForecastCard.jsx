import { getWeatherIcon } from '../utils/weatherCodes'

const ForecastCard = ({ date, weatherCode, maxTemp, minTemp }) => {
  const icon = getWeatherIcon(weatherCode)
  const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' })

  return (
    <div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-lg p-5 text-center min-w-[130px] transform hover:scale-110 hover:shadow-2xl transition-all duration-300 border border-white/50 cursor-pointer group">
      <div className="font-bold text-purple-700 mb-3 text-lg">{dayName}</div>
      <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-300">{icon}</div>
      <div className="flex justify-center gap-3 text-base">
        <span className="font-bold text-gray-800 text-lg">{Math.round(maxTemp)}°</span>
        <span className="text-gray-500 font-medium">{Math.round(minTemp)}°</span>
      </div>
    </div>
  )
}

export default ForecastCard
