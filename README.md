# Pokémon — Bento Grid

PWA para recorrer los 1025 Pokémon, votar con amor o sin amor y compartir colecciones.

## Stack
- React 19 + Vite 7
- Tailwind CSS 4
- Zustand 5 para estado global
- PokéAPI con caché en memoria y concurrencia limitada
- GitHub Pages con build automático en GitHub Actions

## Arquitectura

```text
src/
  components/   # UI reutilizable: tarjetas, fichas, navegación y arte
  data/         # constantes y reglas del dominio Pokémon
  services/     # cliente PokéAPI, caché y control de solicitudes
  store/        # estado global Zustand y persistencia local
  App.jsx       # composición de pantallas y flujos de aplicación
  main.jsx      # punto de entrada React
  index.css     # estilos globales
```

## Persistencia y compatibilidad
El store Zustand conserva la clave local `pokemor-v1` y el formato JSON anterior, por lo que los votos, el progreso, los Pokémon ocultos y la papelera existentes se mantienen al actualizar la aplicación en el mismo navegador.

## Desarrollo local
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

App: https://shonydev.github.io/pokemon/
