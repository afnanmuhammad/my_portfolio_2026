  import { defineConfig } from 'vite'
  import tailwindcss from '@tailwindcss/vite'

  export default defineConfig({
    plugins: [
      tailwindcss(),
    ],
    animation: {
      'spin-slow': 'spin 6s linear infinite',
    },
  })


