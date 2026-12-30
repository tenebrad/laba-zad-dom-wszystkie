import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Zdjęcia w tle pobiera i zmniejsza nasz serwer; dozwolony jest tylko serwis Unsplash.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
