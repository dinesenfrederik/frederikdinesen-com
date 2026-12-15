/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    return [
      {
        // Baseline security headers for every page. No full CSP yet: the static pages rely on inline
        // scripts (consent bootstrap, JSON-LD) and several third parties, so a CSP needs its own pass.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
      {
        // Self-hosted fonts never change under the same name, so let browsers keep them.
        source: '/assets/fonts/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    // The static homepages are also reachable as /index.html and /en/index.html.
    // Redirect those duplicates to the canonical URLs.
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/en/index.html', destination: '/en', permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/',
        destination: '/index.html',
      },
      {
        source: '/en',
        destination: '/en/index.html',
      },
      {
        source: '/en/',
        destination: '/en/index.html',
      },
      {
        source: '/terms',
        destination: '/terms.html',
      },
      {
        source: '/terms.html',
        destination: '/terms.html',
      },
    ];
  },
};

module.exports = nextConfig;

