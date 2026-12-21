/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dabeszxyj/**",
      },
       {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "www.sahyogcare4u.org",
      },
      {
        protocol: "https",
        hostname: "give.do",
      },
      {
        protocol: "https",
        hostname: "khushii.org",
      },
       {
        protocol: "https",
        hostname: "www.ruralvoice.in",
      },
      {
        protocol: "https",
        hostname: "give.do",
      },
      {
        protocol: "https",
        hostname: "files.globalgiving.org",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
};

export default nextConfig;
