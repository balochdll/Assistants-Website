import type { NextConfig } from "next";
import { redirects } from "./redirects";

const nextConfig: NextConfig = {
  // The old WordPress URLs all end in "/", and every ranking URL keeps its exact address.
  trailingSlash: true,
  async redirects() {
    return redirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
