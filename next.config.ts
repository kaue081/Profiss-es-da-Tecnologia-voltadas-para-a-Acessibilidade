/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Permite qualquer site com HTTPS
      },
      {
        protocol: 'http',
        hostname: '**', // Permite qualquer site com HTTP (opcional, mas útil)
      },
    ],
  },
};

export default nextConfig;