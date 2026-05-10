# portafolio-andrea-paredes

Portfolio en Nuxt 4 + Vue 3 + TypeScript.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Instalacion

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

Abre la URL que muestra Nuxt en consola (por defecto `http://localhost:3000`, o `3001` si `3000` esta ocupada).

## Build y preview

```bash
npm run build
npm run preview
```

## Scripts utiles

```bash
npm run lint
npm run test
npx tsc --noEmit
```

## Variables de entorno (EmailJS)

Si usas el formulario de contacto con EmailJS, crea un archivo `.env` en la raiz con:

```env
NUXT_PUBLIC_EMAILJS_SERVICE_ID=
NUXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NUXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

Sin estas variables, el formulario mostrara un error de configuracion.
