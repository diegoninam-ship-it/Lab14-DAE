import { useQuery } from '@tanstack/react-query'
import { getNowPlaying, getTrending, getMovieDetail, searchMovies } from '@/services/movies'

export function useNowPlaying(page = 1) {
  return useQuery({
    queryKey: ['movies', 'now_playing', page],
    queryFn: () => getNowPlaying(page),
  })
}

export function useTrending() {
  return useQuery({
    queryKey: ['movies', 'trending'],
    queryFn: getTrending,
  })
}

export function useMovieDetail(id: number) {
  return useQuery({
    queryKey: ['movies', 'detail', id],
    queryFn: () => getMovieDetail(id),
    enabled: !!id,
  })
}

export function useSearchMovies(query: string, page = 1) {
  return useQuery({
    queryKey: ['movies', 'search', query, page],
    queryFn: () => searchMovies(query, page),
    enabled: !!query,
  })
}