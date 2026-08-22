import axios from 'axios'

const openWeatherApi = axios.create({
  baseURL: '/api/openweather',
  timeout: 10000,
})

const request = async (type, params) => {
  const response = await openWeatherApi.get('', {
    params: { type, ...params },
  })

  return response.data
}

export const searchCities = (query, limit = 5) => {
  return request('search', { q: query, limit })
}

export const getCurrentWeather = (lat, lon) => {
  return request('current', { lat, lon })
}

export const getAirPollution = (lat, lon) => {
  return request('air', { lat, lon })
}
