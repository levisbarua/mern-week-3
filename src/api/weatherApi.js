// Using Open-Meteo API (no API key required)
const BASE_URL = 'https://api.open-meteo.com/v1'
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1'

export const searchCities = async (query) => {
  if (!query || query.length < 2) return []
  
  try {
    const response = await fetch(
      `${GEOCODING_URL}/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
    )
    const data = await response.json()
    return data.results || []
  } catch (error) {
    console.error('Error searching cities:', error)
    return []
  }
}

export const getWeatherData = async (latitude, longitude) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`
    )
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching weather data:', error)
    throw error
  }
}
