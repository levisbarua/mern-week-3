# Weather Dashboard - React + Tailwind CSS Assignment

A responsive weather dashboard application built with React, Vite, and Tailwind CSS.

## Features

- 🔍 **City Search**: Search for any city worldwide with autocomplete
- 🌤️ **Current Weather**: View real-time weather conditions
- 📅 **7-Day Forecast**: See weather predictions for the week ahead
- ❤️ **Favorites**: Save your favorite cities for quick access
- 📱 **Responsive Design**: Works seamlessly on all devices
- 🎨 **Beautiful UI**: Styled with Tailwind CSS

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Open-Meteo API** - Free weather data API (no API key required)

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── WeatherCard.jsx
│   ├── ForecastCard.jsx
│   ├── LoadingSpinner.jsx
│   └── ErrorMessage.jsx
├── pages/           # Page components
│   ├── HomePage.jsx
│   └── FavoritesPage.jsx
├── hooks/           # Custom React hooks
│   ├── useWeatherData.js
│   └── useDebounce.js
├── context/         # React context providers
│   └── WeatherContext.jsx
├── api/             # API integration functions
│   └── weatherApi.js
├── utils/           # Utility functions
│   └── weatherCodes.js
└── App.jsx          # Main application component
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Features Implemented

### ✅ Component Architecture
- Reusable components (WeatherCard, ForecastCard, SearchBar, etc.)
- Proper component composition and props handling
- Separation of concerns

### ✅ State Management
- React Context API for global state (favorites)
- Local state management with useState
- Custom hooks for data fetching

### ✅ React Hooks
- useState for local state
- useEffect for side effects
- useContext for global state
- Custom hooks (useWeatherData, useDebounce)

### ✅ API Integration
- City search with autocomplete
- Real-time weather data fetching
- 7-day forecast data
- Error handling

### ✅ Tailwind CSS Styling
- Responsive design with Tailwind utilities
- Custom color schemes and gradients
- Hover effects and transitions
- Mobile-first approach

### ✅ Additional Features
- LocalStorage for persisting favorites
- Debounced search for better performance
- Loading states and error handling
- Weather icons and descriptions

## Deployment URL

[Add your deployment URL here after deploying to Vercel/Netlify/etc.]

## API Used

This project uses the [Open-Meteo API](https://open-meteo.com/), which provides:
- Free weather data
- No API key required
- Global coverage
- Reliable and fast

## License

MIT
