import { NavLink } from 'react-router-dom'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { List } from '@phosphor-icons/react'
import Cart from '@/components/Cart'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/movies', label: 'Películas' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-foreground">
            CineSpoilerS
          </span>
          <Badge variant="outline" className="text-xs text-muted-foreground">
            Beta
          </Badge>
        </NavLink>

        {/* Links desktop + Cart */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  isActive
                    ? 'text-sm font-medium text-foreground'
                    : 'text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <Cart />

          {/* Menú móvil */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden cursor-pointer"
              >
                <List size={18} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border">
              <nav className="flex flex-col gap-4 mt-8">
                {links.map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end
                    className={({ isActive }) =>
                      isActive
                        ? 'text-sm font-medium text-foreground'
                        : 'text-sm font-medium text-muted-foreground hover:text-foreground transition-colors'
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

      </div>
      <Separator />
    </header>
  )
}