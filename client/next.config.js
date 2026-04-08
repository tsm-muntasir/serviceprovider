/** @type {import('next').NextConfig} */
const nextConfig = {
  // Proxy all /api/* calls to Express backend during dev
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/:path*`,
      },
    ];
  },
  images: {
    domains: ['res.cloudinary.com', 'localhost'],
  },
};

module.exports = nextConfig;
