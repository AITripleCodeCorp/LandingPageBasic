/** Salon pages built from web-maker/ into public/salony. The folder name is the public address. */
const SALONS = [
  "demo-nieoficjalne-ThaiOrganic",
  "demo-nieoficjalne-Greentar",
  "demo-nieoficjalne-Awin",
  "demo-nieoficjalne-Gardens",
  "demo-nieoficjalne-RemArt",
  "demo-nieoficjalne-MKOgrody",
  "demo-nieoficjalne-DekarzZachara",
  "demo-nieoficjalne-FilBud",
  "demo-nieoficjalne-RenowacjaMebliZajac",
  "demo-nieoficjalne-Drewalt",
  "demo-nieoficjalne-Meblarnia",
  "demo-nieoficjalne-MasazUBialeckiego",
  "demo-nieoficjalne-JakW7Niebie",
  "demo-nieoficjalne-NataliaRostek",
  "demo-nieoficjalne-FizjoWarsztat",
  "demo-nieoficjalne-PieknaIBestia",
  "demo-nieoficjalne-CosSlodkiego",
  "demo-nieoficjalne-LutnictwoGancarek",
  "demo-nieoficjalne-KwiatowaAlejka",
  "demo-nieoficjalne-ZielonySerwis",
  "demo-nieoficjalne-Listowie",
]

/** The salon pages belong to the TwinCodeCorp domain only, so framelsy.com must not serve them. */
const notFramelsy = [{ type: "host", value: "(?:www\\.)?framelsy\\..*" }]

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: "/web-maker", destination: "/salony/index.html", missing: notFramelsy },
      ...SALONS.flatMap((salon) => [
        { source: `/${salon}`, destination: `/salony/${salon}/index.html`, missing: notFramelsy },
        { source: `/${salon}/:version`, destination: `/salony/${salon}/:version/index.html`, missing: notFramelsy },
      ]),
    ]
  },
  async headers() {
    return [
      {
        // File names in this folder contain a content hash, so they never change.
        source: "/salony/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ]
  },
}

export default nextConfig
