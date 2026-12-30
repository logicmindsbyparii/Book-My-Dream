// The backend runs on Vercel next to the site (api/server.ts), so every request goes to
// the site's own domain. Local dev uses the Vite proxy. The old VITE_API_URL setting,
// which pointed at Render, is deliberately not used any more.
export const API_URL = '';

export const getImageUrl = (path: string | undefined) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  if (path.startsWith('uploads/') || path.startsWith('uploads\\')) return `${API_URL}/${path.replace('\\', '/')}`;
  if (path.startsWith('/uploads/')) return `${API_URL}${path}`;
  return path;
};