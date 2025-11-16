# ADS Agent

A modern web application built with Vite + Vue 3 + Tailwind CSS 4 + Hono.

## Tech Stack

- **Frontend Framework**: Vue 3 with `<script setup>` SFCs
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **Backend**: Hono (lightweight web framework)
- **Package Manager**: Bun (NOT npm)
- **Language**: TypeScript

## Prerequisites

- [Bun](https://bun.sh) installed on your system

## Getting Started

### Install Dependencies

```bash
bun install
```

### Development

Run the frontend development server:

```bash
bun dev
```

Run the backend server:

```bash
bun server
```

The frontend will be available at `http://localhost:5173`
The backend API will be available at `http://localhost:3000`

### Build for Production

```bash
bun build
```

### Preview Production Build

```bash
bun preview
```

## Project Structure

```
ads-agent/
├── src/              # Vue 3 frontend source code
│   ├── assets/       # Static assets
│   ├── components/   # Vue components
│   ├── App.vue       # Root component
│   ├── main.js       # Application entry point
│   └── style.css     # Tailwind CSS imports
├── server/           # Hono backend
│   └── index.ts      # Server entry point
├── public/           # Public static files
└── package.json      # Project dependencies
```

## API Endpoints

- `GET /api/health` - Health check endpoint

## Learn More

- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vite.dev/)
- [Tailwind CSS 4 Documentation](https://tailwindcss.com/)
- [Hono Documentation](https://hono.dev/)
- [Bun Documentation](https://bun.sh/docs)
