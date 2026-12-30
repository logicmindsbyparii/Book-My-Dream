// The whole backend (tours-backend-main) runs here as one Vercel function.
// vercel.json sends every /api request to it, except the files next to it in api/.
import { createRequire } from 'node:module'

// The backend is CommonJS (its own package.json), while this folder is an ES module,
// so it is loaded with require, which finds its files without extensions.
const require = createRequire(import.meta.url)
const backend = require('../tours-backend-main/src/index')

export default backend.default ?? backend
