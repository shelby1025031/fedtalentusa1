import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Image optimization stays OFF (Vercel cost rule, same as VisaTalentUSA).
  images: {
    unoptimized: true,
  },
  // 301s for merged duplicate recipient profiles (see scripts/merge-groups.json).
  async redirects() {
    return [
      { source: "/contractors/lockheed-martin-corporation", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-7143", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-0041", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-2159", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-0924", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-2973", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-9090", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-8494", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/lockheed-martin-corporation-6037", destination: "/contractors/lockheed-martin-corp", permanent: true },
      { source: "/contractors/bae-systems-plc-9147", destination: "/contractors/bae-systems-plc", permanent: true },
      { source: "/contractors/leidos-inc", destination: "/contractors/leidos-holdings-inc", permanent: true },
      { source: "/contractors/leidos-inc-8987", destination: "/contractors/leidos-holdings-inc", permanent: true },
    ];
  },
};

export default nextConfig;
