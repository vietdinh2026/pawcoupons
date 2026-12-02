/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    outputFileTracingIncludes: {
      '/sitemap.xml': ['./content/guides/**/*'],
    },
  },
};
export default nextConfig;
