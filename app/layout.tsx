import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "./Component/navigation/Navbar";
import { siteMetadata } from "./Seo.config";
import { structuredData } from "./data/structured-data";
import StarfieldBackground from "./Component/effects/StarfieldBackgroundClient";
import SpatialNavigation from "./Component/effects/SpatialNavigationClient";
import JsonLdScript from "./Component/shared/JsonLdScript";

export const metadata = siteMetadata;

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Same-origin preconnect — speeds up the very first request. */}
        <link rel="preconnect" href="https://wahb.buttnetworks.com" crossOrigin="anonymous" />
        {/* LCP image preload — browser starts fetching before HTML parses. */}
        <link
          rel="preload"
          as="image"
          href="/Avatar.webp"
          fetchPriority="high"
        />
      </head>
      <body>
        <JsonLdScript id="site-structured-data" data={structuredData} />
        <div className="relative z-0 min-h-screen bg-transparent dark:bg-[#080e1a]">
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <StarfieldBackground />
            <SpatialNavigation />
            <Navbar />
            <main className="pt-20 md:pt-24 bg-transparent text-black dark:text-white">
              {children}
            </main>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}