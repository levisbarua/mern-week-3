import { useState, useEffect } from 'react'
import { searchCities } from '../api/weatherApi'
import { useDebounce } from '../hooks/useDebounce'

const SearchBar = ({ onSelectCity }) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const debouncedQuery = useDebounce(query, 500)

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setResults([])
      return
    }

    const search = async () => {
      setLoading(true)
      const cities = await searchCities(debouncedQuery)
      setResults(cities)
      setLoading(false)
    }

    search()
  }, [debouncedQuery])

  const handleSelect = (city) => {
    onSelectCity(city)
    setQuery('')
    setResults([])
  }

  return (
    <div className="relative w-full max-w-2xl">
      <div className={`relative transition-all duration-300 ${isFocused ? 'scale-105' : ''}`}>
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-2xl">🔍</span>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search for any city in the world..."
          className="w-full pl-14 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-white/50 focus:border-white focus:outline-none shadow-2xl text-lg font-medium text-gray-800 placeholder-gray-400 transition-all duration-300"
        />
        {loading && (
          <div className="absolute right-4 top-4 flex items-center gap-2 text-purple-600">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
            <span className="text-sm font-medium">Searching...</span>
          </div>
        )}
      </div>
      {results.length > 0 && (
        <div className="absolute z-20 w-full mt-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl max-h-80 overflow-y-auto border border-white/50">
          {results.map((city, index) => (
            <button
              key={city.id}
              onClick={() => handleSelect(city)}
              className="w-full px-6 py-4 text-left hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 border-b last:border-b-0 transition-all duration-200 group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl group-hover:scale-125 transition-transform">📍</span>
                <div>
                  <div className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">
                    {city.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {city.admin1 && `${city.admin1}, `}{city.country}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar
