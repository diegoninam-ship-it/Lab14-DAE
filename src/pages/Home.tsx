import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, FilmSlate } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import MovieCard from '@/components/MovieCard'
import MovieCardSkeleton from '@/components/MovieCardSkeleton'
import { useTrending, useNowPlaying } from '@/hooks/useMovies'
import { getBackdropUrl } from '@/lib/tmdb-image'

export default function Home() {
  const navigate = useNavigate()
  const { data: trending, isLoading: trendingLoading } = useTrending()
  const { data: nowPlaying, isLoading: nowPlayingLoading } = useNowPlaying()

  const featured = trending?.results[0]

  return (
    <div className="min-h-[100dvh] bg-background">

      {/* ── Hero ── */}
      <section className="relative min-h-[80dvh] flex items-end overflow-hidden">

        {/* Backdrop */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={getBackdropUrl(featured.backdrop_path)}
              alt={featured.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </motion.div>
        )}

        {/* Hero content — left aligned */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
            className="max-w-xl"
          >
            <Badge
              variant="outline"
              className="mb-4 border-white/20 text-muted-foreground bg-white/5 backdrop-blur"
            >
              <FilmSlate size={12} className="mr-1.5" />
              En tendencia esta semana
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none text-foreground mb-4">
              {trendingLoading ? (
                <span className="opacity-30">Cargando...</span>
              ) : (
                featured?.title
              )}
            </h1>

            <p className="text-base text-muted-foreground leading-relaxed max-w-[55ch] mb-8 line-clamp-3">
              {featured?.overview}
            </p>

            <div className="flex items-center gap-3">
              <Button
                onClick={() => featured && navigate(`/movies/${featured.id}`)}
                className="cursor-pointer active:scale-[0.98] transition-transform"
                size="lg"
              >
                Ver detalles
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/movies')}
                className="cursor-pointer border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 active:scale-[0.98] transition-transform"
              >
                Explorar catálogo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Separator className="opacity-30" />

      {/* ── Now Playing Grid ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
              Cartelera
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">
              En cines ahora
            </h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate('/movies')}
            className="text-muted-foreground hover:text-foreground cursor-pointer hidden md:flex items-center gap-1"
          >
            Ver todas
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {nowPlayingLoading
            ? Array.from({ length: 12 }).map((_, i) => (
                <MovieCardSkeleton key={i} />
              ))
            : nowPlaying?.results.slice(0, 12).map((movie, i) => (
                <MovieCard key={movie.id} movie={movie} index={i} />
              ))}
        </div>
      </section>

    </div>
  )
}