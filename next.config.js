/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://65.20.73.120:8003/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;