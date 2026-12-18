/** @type {import('next').NextConfig} */
const webpack = require("webpack");

const nodeFallbacks = {
  os: false,
  path: false,
  url: false,
  fs: false,
  buffer: false,
  process: false,
  crypto: false,
  events: false,
  util: false,
  net: false,
  tls: false,
  stream: false,
  http: false,
  https: false,
  zlib: false,
  module: false,
  async_hooks: false,
  perf_hooks: false,
  child_process: false,
};

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sw-store-images.s3.sa-east-1.amazonaws.com",
        pathname: "**"
      },
    ],
  },
  webpack: (config) => {
    config.resolve.fallback = { ...config.resolve.fallback, ...nodeFallbacks };
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/^node:/, (resource) => {
        resource.request = resource.request.replace(/^node:/, "");
      })
    );
    return config;
  },
};

module.exports = nextConfig
