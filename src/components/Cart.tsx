import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Trash, Plus, Minus, X } from '@phosphor-icons/react'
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
        className="w-full sm:max-w-md bg-background border-border flex flex-col"
      >
        <SheetHeader className="pb-4">
          <SheetTitle className="text-foreground font-bold tracking-tight flex items-center justify-between">
            <span>Tu carrito</span>
            {items.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-muted-foreground hover:text-destructive cursor-pointer text-xs"
              >
                <Trash size={12} className="mr-1" />
                Vaciar
              </Button>
            )}
          </SheetTitle>
        </SheetHeader>

        <Separator className="opacity-30" />

        {/* Empty state */}
        {items.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
            <ShoppingCart size={48} className="text-muted-foreground/20" />
            <p className="text-sm font-medium text-foreground">
              Tu carrito está vacío
            </p>
            <p className="text-xs text-muted-foreground max-w-[28ch]">
              Agrega tickets desde el detalle de cada película.
            </p>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          <AnimatePresence initial={false}>
            {items.map(({ movie, quantity }) => (
              <motion.div
                key={movie.id}
                layout
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="flex gap-3 items-start"
              >
                {/* Poster */}
                <div className="w-14 h-20 rounded-lg overflow-hidden shrink-0 border border-border">
                  <img
                    src={getPosterUrl(movie.poster_path, 'w154')}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground leading-snug line-clamp-2 mb-1">
                    {movie.title}
                  </p>
                  <p className="text-xs text-muted-foreground mb-3">
                    S/ {TICKET_PRICE.toFixed(2)} por ticket
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6 cursor-pointer border-border active:scale-[0.98] transition-transform"
                      onClick={() => updateQuantity(movie.id, quantity - 1)}
                    >
                      <Minus size={10} />
                    </Button>
                    <span className="text-sm font-medium text-foreground w-4 text-center">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6 cursor-pointer border-border active:scale-[0.98] transition-transform"
                      onClick={() => updateQuantity(movie.id, quantity + 1)}
                    >
                      <Plus size={10} />
                    </Button>
                  </div>
                </div>

                {/* Subtotal + remove */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <p className="text-sm font-semibold text-foreground">
                    S/ {(quantity * TICKET_PRICE).toFixed(2)}
                  </p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 cursor-pointer text-muted-foreground hover:text-destructive"
                    onClick={() => removeItem(movie.id)}
                  >
                    <X size={12} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <>
            <Separator className="opacity-30" />
            <div className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {count} ticket{count !== 1 ? 's' : ''}
                </span>
                <span className="text-lg font-bold text-foreground tracking-tight">
                  S/ {total.toFixed(2)}
                </span>
              </div>
              <Button
                className="w-full cursor-pointer active:scale-[0.98] transition-transform"
                size="lg"
              >
                Proceder al pago
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}