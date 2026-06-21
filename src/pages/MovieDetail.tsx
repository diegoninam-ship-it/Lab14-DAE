import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Star,
  Clock,
  CalendarBlank,
  Ticket,
  FilmSlate,
  Check,
} from '@phosphor-icons/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { getPosterUrl, getBackdropUrl } from '@/lib/tmdb-image'
import { useMovieDetail } from '@/hooks/useMovies'
import { useCartStore } from '@/store/useCartStore'

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: movie, isLoading, isError } = useMovieDetail(Number(id))
  const addItem = useCartStore((state) => state.addItem)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    if (!movie) return
    addItem(movie)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  // ── Error state ──
  if (isError) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-4">
        <FilmSlate size={48} className="text-muted-foreground/30" />
        <p className="text-lg font-medium text-foreground">
          No pudimos cargar esta película
        </p>
        <Button
          variant="outline"
          onClick={() => navigate('/movies')}
          className="cursor-pointer"
        >
          <ArrowLeft size={14} className="mr-2" />
          Volver al catálogo
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] bg-background">

      {/* ── Backdrop ── */}
      <div className="relative h-[50dvh] overflow-hidden">
        {isLoading ? (
          <Skeleton className="w-full h-full rounded-none" />
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="w-full h-full"
          >
            <img
              src={getBackdropUrl(movie?.backdrop_path ?? null)}
              alt={movie?.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
          </motion.div>
        )}
      </div>

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-10 pb-20">

        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 cursor-pointer text-muted-foreground hover:text-foreground active:scale-[0.98] transition-transform"
        >
          <ArrowLeft size={14} className="mr-2" />
          Volver
        </Button>

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 lg:gap-12">

          {/* ── Poster ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
            className="hidden md:block"
          >
            {isLoading ? (
              <Skeleton className="w-full aspect-[2/3] rounded-xl" />
            ) : (
              <div className="rounded-xl overflow-hidden border border-border shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
                <img
                  src={getPosterUrl(movie?.poster_path ?? null)}
                  alt={movie?.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </motion.div>

          {/* ── Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
          >
            {isLoading ? (
              <div className="space-y-4 pt-8">
                <Skeleton className="h-12 w-3/4 rounded" />
                <Skeleton className="h-5 w-1/3 rounded" />
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-5/6 rounded" />
                <Skeleton className="h-4 w-4/6 rounded" />
              </div>
            ) : (
              <div className="pt-4">

                {/* Tagline */}
                {movie?.tagline && (
                  <p className="text-sm text-muted-foreground italic mb-3 tracking-wide">
                    "{movie.tagline}"
                  </p>
                )}

                {/* Title */}
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-none text-foreground mb-4">
                  {movie?.title}
                </h1>

                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Star weight="fill" size={14} className="text-yellow-400" />
                    <span className="text-foreground font-medium">
                      {movie?.vote_average.toFixed(1)}
                    </span>
                    <span>/ 10</span>
                  </span>
                  <Separator orientation="vertical" className="h-4" />
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {movie?.runtime ? `${movie.runtime} min` : 'N/A'}
                  </span>
                  <Separator orientation="vertical" className="h-4" />
                  <span className="flex items-center gap-1.5">
                    <CalendarBlank size={14} />
                    {movie?.release_date?.slice(0, 4) ?? '—'}
                  </span>
                  <Separator orientation="vertical" className="h-4" />
                  <Badge
                    variant="outline"
                    className="border-border text-muted-foreground capitalize"
                  >
                    {movie?.status}
                  </Badge>
                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {movie?.genres.map((genre) => (
                    <Badge
                      key={genre.id}
                      variant="secondary"
                      className="text-xs"
                    >
                      {genre.name}
                    </Badge>
                  ))}
                </div>

                <Separator className="mb-6 opacity-30" />

                {/* Overview */}
                <p className="text-base text-muted-foreground leading-relaxed max-w-[65ch] mb-8">
                  {movie?.overview || 'Sin descripción disponible.'}
                </p>

                {/* CTA con flip animado */}
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  className="cursor-pointer active:scale-[0.98] transition-all min-w-[180px]"
                >
                  <AnimatePresence mode="wait">
                    {added ? (
                      <motion.span
                        key="added"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <Check size={16} />
                        Agregado
                      </motion.span>
                    ) : (
                      <motion.span
                        key="buy"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <Ticket size={16} />
                        Comprar ticket
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>

              </div>
            )}
          </motion.div>
        </div>

        {/* ── Production companies ── */}
        {!isLoading && movie?.production_companies && movie.production_companies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
            className="mt-16"
          >
            <Separator className="mb-8 opacity-30" />
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
              Producción
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {movie.production_companies
                .filter((c) => c.logo_path)
                .map((company) => (
                  <div key={company.id} className="flex items-center gap-2">
                    <img
                      src={`https://image.tmdb.org/t/p/w92${company.logo_path}`}
                      alt={company.name}
                      className="h-6 object-contain brightness-0 invert opacity-50 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  )
}