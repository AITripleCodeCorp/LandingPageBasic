import type { Metadata } from 'next'

// TikTok app review requires the browser-tab icon on Framelsy pages to match the app icon,
// so these pages use the Framely icon instead of the TwinCodeCorp favicon.
export const metadata: Metadata = {
  icons: {
    icon: { url: '/framely/icon.png', type: 'image/png', sizes: '1024x1024' },
    apple: { url: '/framely/apple-icon.png', sizes: '180x180' },
  },
}

export default function FramelyLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
