# ChinosAcademy (MERN Monorepo)

Estructura base para un proyecto Full Stack MERN con React (Vite) y Node/Express.

## Requisitos
- Node.js 18+ (o 20+ recomendado)
- MongoDB Atlas o instancia local

## Instalacion

### Client
```
cd client
npm install
```

### Server
```
cd server
npm install
```

## Variables de entorno (server)
Copia el archivo de ejemplo y completa los valores:
```
cd server
copy .env.example .env
```

Variables requeridas:
- MONGODB_URI
- PORT (opcional, por defecto 4000)

## Ejecutar en desarrollo

### Terminal 1 (client)
```
cd client
npm run dev
```

### Terminal 2 (server)
```
cd server
npm run dev
```

Sugerencia: abre dos terminales en VS Code, una para client y otra para server.
