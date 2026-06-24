/** @type {import('next').NextConfig} */

// Set NEXT_PUBLIC_BASE_PATH (e.g. "/ielts-listening-platform") when deploying to
// GitHub Pages project sites. Leave empty for Vercel or custom-domain GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Set STATIC_EXPORT=true for GitHub Pages (produces a static ./out folder).
// Leave unset for Vercel (enables server features if you add them later).
const isStaticExport = process.env.STATIC_EXPORT === 'true';

const nextConfig = {
  reactStrictMode: true,
  ...(isStaticExport ? { output: 'export' } : {}),
  basePath: basePath || undefined,
  images: {
    // GitHub Pages has no image optimization server.
    unoptimized: isStaticExport,
  },
  // Expose basePath to client code for prefixing /audio and /images URLs.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  trailingSlash: isStaticExport,
};

export default nextConfig;
