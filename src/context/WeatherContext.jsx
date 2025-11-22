import { createContext, useState, useContext } from 'react'

const WeatherContext = createContext()

export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeather must be used within WeatherProvider')
  }
  return context
}

export const WeatherProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weatherFavorites')
    return saved ? JSON.parse(saved) : []
  })

  const addFavorite = (city) => {
    const newFavorites = [...favorites, city]
    setFavorites(newFavorites)
    localStorage.setItem('weatherFavorites', JSON.stringify(newFavorites))
  }

  const removeFavorite = (cityId) => {
    const newFavorites = favorites.filter(city => city.id !== cityId)
    setFavorites(newFavorites)
    localStorage.setItem('weatherFavorites', JSON.stringify(newFavorites))
  }

  const isFavorite = (cityId) => {
    return favorites.some(city => city.id === cityId)
  }

  return (
    <WeatherContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </WeatherContext.Provider>
  )
}
