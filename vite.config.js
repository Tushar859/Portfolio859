import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Serves the Vercel function in /api/chat.js during `npm run dev`,
// so the chatbot works locally with GROQ_API_KEY from .env.local.
const localApi = (env) => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      for (const key of ['GROQ_API_KEY', 'GROQ_MODEL']) {
        if (env[key] && !process.env[key]) process.env[key] = env[key]
      }
      try {
        const mod = await server.ssrLoadModule('/api/chat.js')
        await mod.default(req, res)
      } catch (err) {
        console.error(err)
        if (!res.headersSent) { res.statusCode = 500; res.end('{"error":"dev_server_error"}') }
      }
    })
  },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localApi(env)],
    server: {
      port: 3000,
      open: true,
    },
  }
})
