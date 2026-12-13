import type { NextConfig } from "next";

const config: NextConfig = {
  // Every page is generated at build time, so the site can be hosted anywhere for free.
  output: "export",
  trailingSlash: true,
  // Lets a phone on the same home network open the development site. Has no effect on the published site.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
};
export default config;
