import axios from 'axios'
import process from 'node:process'

const endpointByType = {
  current: '/data/2.5/weather',
  air: '/data/2.5/air_pollution',
  search: '/geo/1.0/direct',
}

const isValidCoordinate = (value, min, max) => {
  const numberValue = Number(value)
  return Number.isFinite(numberValue) && numberValue >= min && numberValue <= max
}

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    return response.status(405).json({ message: 'GET 요청만 사용할 수 있습니다.' })
  }

  const { type, lat, lon, q, limit = 5 } = request.query
  const endpoint = endpointByType[type]

  if (!endpoint) {
    return response.status(400).json({ message: '지원하지 않는 날씨 요청입니다.' })
  }

  if (type === 'search' && !q?.trim()) {
    return response.status(400).json({ message: '검색할 도시 이름을 입력해 주세요.' })
  }

  if (type !== 'search' && (!isValidCoordinate(lat, -90, 90) || !isValidCoordinate(lon, -180, 180))) {
    return response.status(400).json({ message: '올바른 위도와 경도를 입력해 주세요.' })
  }

  if (!process.env.OPENWEATHER_API_KEY) {
    return response.status(500).json({ message: '서버에 OpenWeather API 키가 설정되지 않았습니다.' })
  }

  const params =
    type === 'search'
      ? { q: q.trim(), limit: Math.min(Number(limit) || 5, 10) }
      : { lat, lon, units: 'metric', lang: 'kr' }

  try {
    const openWeatherResponse = await axios.get(`https://api.openweathermap.org${endpoint}`, {
      params: {
        ...params,
        appid: process.env.OPENWEATHER_API_KEY,
      },
      timeout: 10000,
    })

    return response.status(200).json(openWeatherResponse.data)
  } catch (error) {
    const status = error.response?.status || 500
    const message = error.response?.data?.message || 'OpenWeather 요청에 실패했습니다.'
    return response.status(status).json({ message })
  }
}
