const BASE = import.meta.env.VITE_TMDB_IMAGE_URL

export const getPosterUrl = (path: string | null, size = 'w500') =>
  path ? `${BASE}/${size}${path}` : '/placeholder-poster.jpg'

export const getBackdropUrl = (path: string | null, size = 'w1280') =>
  path ? `${BASE}/${size}${path}` : '/placeholder-backdrop.jpg'