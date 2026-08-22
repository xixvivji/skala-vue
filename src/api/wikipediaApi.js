import axios from 'axios'

const wikipediaApi = axios.create({
  baseURL: 'https://ko.wikipedia.org/api/rest_v1',
  timeout: 10000,
})

export const getCitySummary = async (cityName) => {
  const encodedCityName = encodeURIComponent(cityName)
  const response = await wikipediaApi.get(`/page/summary/${encodedCityName}`)

  return response.data
}
