/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    return [{ source: '/', destination: '/design-1', permanent: true }];
  },
};

export default nextConfig;
