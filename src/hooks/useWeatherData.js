import { useState, useEffect } from 'react'
import { getWeatherData } from '../api/weatherApi'

export const useWeatherData = (latitude, longitude) => {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!latitude || !longitude) return

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getWeatherData(latitude, longitude)
        setWeather(data)
      } catch (err) {
        setError('Failed to fetch weather data')
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [latitude, longitude])

  return { weather, loading, error }
}
