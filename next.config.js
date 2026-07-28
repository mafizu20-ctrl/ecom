/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      }
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // 301 Redirects for new URL structure (SEO-friendly)
  redirects: async () => {
    return [
      {
        source: '/about',
        destination: '/about-us',
        permanent: true, // 301 redirect for SEO
      },
      {
        source: '/contact',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/refunds',
        destination: '/returns-refunds',
        permanent: true,
      },
    ]
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'X-Powered-By',
            value: 'DIOORA'
          },
          {
            key: 'Server',
            value: 'DIOORA Server'
          }
        ]
      },
      // Block direct access to PHP files
      {
        source: '/:file*.php',
        headers: [
          {
            key: 'x-robots-tag',
            value: 'noindex'
          }
        ]
      },
      // Block access to hidden files
      {
        source: '/.*',
        headers: [
          {
            key: 'x-robots-tag',
            value: 'noindex'
          }
        ]
      }
    ]
  },
}

module.exports = nextConfig
