import { useState, useCallback, useDeferredValue } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FilmSlate } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'
import SearchBar from '@/components/SearchBar'
import MovieCard from '@/components/MovieCard'
import MovieCardSkeleton from '@/components/MovieCardSkeleton'
import Pagination from '@/components/Pagination'
import { useNowPlaying, useSearchMovies } from '@/hooks/useMovies'

export default function Movies() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const deferredQuery = useDeferredValue(query)

  const isSearching = deferredQuery.trim().length > 0

  const { data: browseData, isLoading: browseLoading } =
    useNowPlaying(page)

  const { data: searchData, isLoading: searchLoading } =
    useSearchMovies(deferredQuery.trim(), page)

  const data = isSearching ? searchData : browseData
  const isLoading = isSearching ? searchLoading : browseLoading

  const handleSearch = useCallback((value: string) => {
    setQuery(value)
    setPage(1)
  }, [])

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="min-h-[100dvh] bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          className="mb-10"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
            Catálogo
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-foreground">
              Películas
            </h1>
            <SearchBar onSearch={handleSearch} />
          </div>
        </motion.div>

        <Separator className="mb-10 opacity-30" />

        {/* Estado vacío */}
        {!isLoading && data?.results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <FilmSlate size={48} className="text-muted-foreground/30 mb-4" />
            <p className="text-lg font-medium text-foreground">
              Sin resultados
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-[40ch]">
              No encontramos películas para "{deferredQuery}". Intenta con otro título.
            </p>
          </motion.div>
        )}

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${deferredQuery}-${page}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
          >
            {isLoading
              ? Array.from({ length: 18 }).map((_, i) => (
                  <MovieCardSkeleton key={i} />
                ))
              : data?.results.map((movie, i) => (
                  <MovieCard key={movie.id} movie={movie} index={i} />
                ))}
          </motion.div>
        </AnimatePresence>

        {/* Paginación */}
        {!isLoading && data && data.total_pages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={Math.min(data.total_pages, 500)}
            onPageChange={handlePageChange}
          />
        )}

      </div>
    </div>
  )
}