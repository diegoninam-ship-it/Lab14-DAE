import tmdb from './tmdb'
import type { MoviesResponse, MovieDetail } from '@/types/tmdb'

export async function getNowPlaying(page = 1): Promise<MoviesResponse> {
  const { data } = await tmdb.get('/movie/now_playing', {
    params: { page },
  })
  return data
}

export async function getTrending(): Promise<MoviesResponse> {
  const { data } = await tmdb.get('/trending/movie/week')
  return data
}

export async function getMovieDetail(id: number): Promise<MovieDetail> {
  const { data } = await tmdb.get(`/movie/${id}`)
  return data
}

export async function searchMovies(query: string, page = 1): Promise<MoviesResponse> {
  const { data } = await tmdb.get('/search/movie', {
    params: { query, page },
  })
  return data
}