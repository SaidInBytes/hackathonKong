/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@repo/ui", "@repo/chat-provider"],
  output: "standalone",
}

export default nextConfig
