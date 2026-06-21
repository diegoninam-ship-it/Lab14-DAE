import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FilmSlate, ArrowLeft } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-6 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        className="text-center"
      >
        <FilmSlate size={64} className="text-muted-foreground/20 mx-auto mb-6" />
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">
          Error 404
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground mb-4">
          Página no encontrada
        </h1>
        <p className="text-base text-muted-foreground max-w-[45ch] mx-auto mb-8">
          La página que buscas no existe o fue movida. Vuelve al inicio y sigue explorando.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button
            onClick={() => navigate('/')}
            className="cursor-pointer active:scale-[0.98] transition-transform"
          >
            Ir al inicio
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="cursor-pointer border-border active:scale-[0.98] transition-transform"
          >
            <ArrowLeft size={14} className="mr-2" />
            Volver
          </Button>
        </div>
      </motion.div>
    </div>
  )
}