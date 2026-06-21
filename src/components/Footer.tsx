import { Separator } from '@/components/ui/separator'
import { FilmSlate } from '@phosphor-icons/react'

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FilmSlate size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium tracking-tight text-foreground">
              CineSpoilerS
            </span>
          </div>
          <Separator orientation="vertical" className="h-4 hidden sm:block opacity-30" />
          <p className="text-xs text-muted-foreground text-center">
            Datos provistos por The Movie Database. Proyecto académico — Tecsup 2026.
          </p>
        </div>
      </div>
    </footer>
  )
}