/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@jobpilot/auth",
    "@jobpilot/database",
    "@jobpilot/shared-types",
    "@jobpilot/ui",
  ],
};
export default nextConfig;
