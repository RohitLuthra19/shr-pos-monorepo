/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['ui-components', 'core-lib'],
  experimental: {
    externalDir: true,
  }
};

export default nextConfig;
