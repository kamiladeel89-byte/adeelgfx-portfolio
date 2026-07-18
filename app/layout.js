import "./globals.css";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://adeelgfx.com"),
  title: "Adeel GFX — YouTube Thumbnail Designer | Pakistan",
  description:
    "Adeel GFX designs high-converting YouTube thumbnails that increase CTR and help creators grow faster. Gaming, finance, documentary, sports, business & education.",
  keywords: [
    "YouTube thumbnail designer",
    "thumbnail design Pakistan",
    "Adeel GFX",
    "high CTR thumbnails",
    "channel branding",
    "YouTube banner design",
  ],
  authors: [{ name: "Adeel GFX" }],
  openGraph: {
    title: "Adeel GFX — Design That Gets Clicks",
    description:
      "High-converting YouTube thumbnails for gaming, finance, documentary, sports, business & education creators.",
    url: "https://adeelgfx.com",
    siteName: "Adeel GFX",
    images: [
      {
        url: "/portfolio/how-to-start-trading.jpg",
        width: 1920,
        height: 1080,
        alt: "Adeel GFX Thumbnail Design Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adeel GFX — Design That Gets Clicks",
    description:
      "High-converting YouTube thumbnails that increase CTR and help creators grow faster.",
    images: ["/portfolio/how-to-start-trading.jpg"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="bg-ink text-bone font-body antialiased selection:bg-accent selection:text-ink">
        {children}
      </body>
    </html>
  );
}
