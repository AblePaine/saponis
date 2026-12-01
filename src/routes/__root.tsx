import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { TooltipProvider } from "@/components/ui/tooltip";
import appCss from "../styles.css?url";

const APP_NAME = "Saponis";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      {
        name: "google-site-verification",
        content: "4hCCq-nPmduKKXwTuZlkgeVtxX-OhcWw_KkgRnzMRL8",
      },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Saponis is a soap and cosmetic recipe lab: a live soap calculator, oil spec sheets, and balm, emulsion, and surfactant calculators on the way.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Saponis" },
      {
        property: "og:title",
        content: "Saponis — soap & cosmetic recipes that do the math",
      },
      {
        property: "og:description",
        content:
          "Saponis is a soap and cosmetic recipe lab: a live soap calculator, oil spec sheets, and balm, emulsion, and surfactant calculators on the way.",
      },
      { property: "og:url", content: "https://saponis.app/" },
      { property: "og:image", content: "https://saponis.app/og.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Saponis — soap & cosmetic recipes that do the math",
      },
      {
        name: "twitter:description",
        content:
          "Saponis is a soap and cosmetic recipe lab: a live soap calculator, oil spec sheets, and balm, emulsion, and surfactant calculators on the way.",
      },
      { name: "twitter:image", content: "https://saponis.app/og.jpg" },
      { name: "theme-color", content: "#3F5A4A" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;1,400&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          defer
          src="https://umami.epoxybench.com/script.js"
          data-website-id="c4b01d9a-2e64-4d98-8d58-1eeb6e3df725"
        />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <TooltipProvider delayDuration={200}>
            <Outlet />
          </TooltipProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
