import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Trash, Plus, Minus, X, Scissors } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { getPosterUrl } from '@/lib/tmdb-image'
import { useCartStore, TICKET_PRICE } from '@/store/useCartStore'

export default function Cart() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
    useCartStore()

  const count = totalItems()
  const total = totalPrice()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative cursor-pointer border-border"
        >
          <ShoppingCart size={16} />
          <AnimatePresence>
            {count > 0 && (
              <motion.div
                key="badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="absolute -top-1.5 -right-1.5"
              >
                <Badge className="h-4 min-w-4 px-1 text-[10px] flex items-center justify-center rounded-full">
                  {count}
                </Badge>
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full sm:max-w-sm bg-[#0a0a0a] border-border flex flex-col p-0 overflow-hidden"
      >
        {/* Header tipo cabecera de ticket */}
        <div className="px-6 pt-6 pb-4 border-b border-dashed border-border">
          <SheetHeader>
            <SheetTitle className="text-foreground font-mono font-bold tracking-widest uppercase text-sm flex items-center justify-between">
              <span>CineSpoilerS</span>
              <span className="text-muted-foreground font-normal text-xs">
                Ticket #{String(count).padStart(4, '0')}
              </span>
            </SheetTitle>
          </SheetHeader>

          {/* Metadata del recibo */}
          <div className="mt-3 grid grid-cols-2 gap-1 font-mono text-[11px] text-muted-foreground">
            <span>FECHA</span>
            <span className="text-right text-foreground">
              {new Date().toLocaleDateString('es-PE')}
            </span>
            <span>SALA</span>
            <span className="text-right text-foreground">DIGITAL 4K</span>
            <span>FORMATO</span>
            <span className="text-right text-foreground">DOLBY ATMOS</span>
          </div>
        </div>

        {/* Separador tipo tijera */}
        <div className="flex items-center gap-2 px-6 py-2 border-b border-dashed border-border">
          <Scissors size={12} className="text-muted-foreground rotate-90" />
          <div className="flex-1 border-t border-dashed border-border/40" />
        </div>

        {/* Empty state */}
        {items.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-6">
            <ShoppingCart size={40} className="text-muted-foreground/20" />
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
              Sin entradas
            </p>
            <p className="text-xs text-muted-foreground max-w-[28ch]">
              Agrega tickets desde el detalle de cada película.
            </p>
          </div>
        )}

        {/* Items estilo líneas de recibo */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence initial={false}>
            {items.map(({ movie, quantity }) => (
              <motion.div
                key={movie.id}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="border-b border-dashed border-border/40"
              >
                <div className="flex gap-3 items-center px-6 py-4">
                  {/* Poster pequeño */}
                  <div className="w-10 h-14 rounded overflow-hidden shrink-0 border border-border/50">
                    <img
                      src={getPosterUrl(movie.poster_path, 'w92')}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono font-medium text-foreground leading-snug line-clamp-1 uppercase tracking-tight">
                      {movie.title}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground mt-0.5">
                      S/ {TICKET_PRICE.toFixed(2)} x entrada
                    </p>

                    {/* Cantidad */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(movie.id, quantity - 1)}
                        className="w-5 h-5 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors cursor-pointer"
                      >
                        <Minus size={8} />
                      </button>
                      <span className="text-xs font-mono text-foreground w-4 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(movie.id, quantity + 1)}
                        className="w-5 h-5 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors cursor-pointer"
                      >
                        <Plus size={8} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal + eliminar */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-xs font-mono font-bold text-foreground">
                      S/ {(quantity * TICKET_PRICE).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeItem(movie.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                    >
                      <X size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Footer tipo pie de recibo */}
        {items.length > 0 && (
          <div className="border-t border-dashed border-border">

            {/* Tijera separadora */}
            <div className="flex items-center gap-2 px-6 py-2 border-b border-dashed border-border/40">
              <Scissors size={12} className="text-muted-foreground rotate-90" />
              <div className="flex-1 border-t border-dashed border-border/40" />
            </div>

            <div className="px-6 py-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>SUBTOTAL</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>SERVICIO</span>
                <span>S/ 0.00</span>
              </div>
              <Separator className="opacity-20 my-2" />
              <div className="flex justify-between text-foreground font-bold text-sm">
                <span>TOTAL</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-muted-foreground text-center pt-1">
                {count} entrada{count !== 1 ? 's' : ''} — INC. IGV
              </p>
            </div>

            <div className="px-6 pb-6">
              <Button
                className="w-full cursor-pointer active:scale-[0.98] transition-transform font-mono tracking-widest uppercase text-xs"
                size="lg"
              >
                Proceder al pago
              </Button>

              <button
                onClick={clearCart}
                className="w-full mt-2 text-[10px] font-mono text-muted-foreground hover:text-destructive transition-colors cursor-pointer uppercase tracking-widest py-1"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}