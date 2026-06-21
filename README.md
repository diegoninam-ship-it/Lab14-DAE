# CineSpoilerS

> E-commerce de tickets de cine construido con React 19 + Vite + TypeScript. Base escalable con UI oscura y cinematográfica.

---

## Screenshots

### Creación de proyecto e instalación de shadcn
![Install](./screenshots/01-captura.png)

### Creación de rutas
![Routes](./screenshots/02-captura.png)

### Creación de layout
![Layout](./screenshots/03-captura.png)

### Homepage
![Home](./screenshots/04-home.png)

### Catálogo de películas
![Movies](./screenshots/05-movies.png)

### Búsqueda en tiempo real
![Search](./screenshots/06-search.png)

### Detalle de película
![Detail](./screenshots/07-detail.png)

### Carrito de tickets
![Cart](./screenshots/08-cart.png)

---

## Tech Stack

| Tecnología | Rol |
|---|---|
| React 19 + Vite | UI + build tool |
| TypeScript | Tipado estático |
| React Router v7 | Navegación |
| TanStack Query | Fetching + caché |
| Axios | Cliente HTTP |
| Zustand | Estado global del carrito |
| shadcn/ui + Tailwind v4 | Componentes + estilos |
| Framer Motion | Animaciones |
| Phosphor Icons | Iconografía |

---

## Getting Started

```bash
git clone https://github.com/tu-usuario/cinespoilers.git
cd cinespoilers
npm install
cp .env.example .env
# Agrega tu TMDB API key en .env
npm run dev
```

---

## Variables de entorno

```
VITE_TMDB_API_KEY=tu_api_key
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_URL=https://image.tmdb.org/t/p
```

Obtén tu API key gratuita en [themoviedb.org](https://www.themoviedb.org/settings/api).

---

## Project Structure

![Directory](./screenshots/09-directory.png)

---

## Routes

| Path | Descripción |
|---|---|
| `/` | Hero + películas en tendencia y cartelera |
| `/movies` | Catálogo completo con búsqueda y paginación |
| `/movies/:id` | Detalle + compra de ticket |
| `*` | 404 |

---

## Autor

**Diego Nina**
Tecsup — Desarrollo de Aplicaciones Empresariales 2026