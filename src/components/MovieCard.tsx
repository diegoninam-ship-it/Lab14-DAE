import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Star } from '@phosphor-icons/react'
import { getPosterUrl } from '@/lib/tmdb-image'
import type { Movie } from '@/types/tmdb'

interface MovieCardProps {
  movie: Movie
  index: number
}

export default function MovieCard({ movie, index }: MovieCardProps) {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay: index * 0.06,
      }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/movies/${movie.id}`)}
      className="group cursor-pointer"
    >
      {/* Poster */}
      <div className="relative overflow-hidden rounded-xl aspect-[2/3] bg-zinc-900 border border-border">
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rating badge */}
        <div className="absolute top-2 right-2">
          <Badge
            variant="secondary"
            className="flex items-center gap-1 bg-black/60 backdrop-blur border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] text-white text-xs"
          >
            <Star weight="fill" size={10} className="text-yellow-400" />
            {movie.vote_average.toFixed(1)}
          </Badge>
        </div>
      </div>

      {/* Info — fuera del card, estilo galería */}
      <div className="mt-3 px-1">
        <p className="text-sm font-medium text-foreground leading-snug line-clamp-1 tracking-tight">
          {movie.title}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {movie.release_date?.slice(0, 4) ?? '—'}
        </p>
      </div>
    </motion.div>
  )
}