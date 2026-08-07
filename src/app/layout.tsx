import type { Metadata, Viewport } from "next";
import { Archivo, Jost } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BagDrawer from "@/components/BagDrawer";
import Bench from "@/components/Bench";
import Rail from "@/components/Rail";
import { BagProvider } from "@/lib/bag";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * One variable family at two widths: expanded for display, condensed for the
 * hallmark/data type. Jost carries running text.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.subline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.subline}`,
    description: site.description,
    type: "website",
    locale: "en_PK",
    images: ["/images/hero-hand.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#101318",
};

/**
 * Runs while the document is still parsing, before anything paints.
 *
 * `data-js` is what lets the stylesheet hide scroll-reveal targets at all: no
 * script, no hiding. The timer is the second half of that bargain — if the
 * observer has not reported for duty within two seconds (a JS error, a chunk
 * that never arrives), the flag comes off and the page shows everything.
 */
const boot = `
document.documentElement.dataset.js="1";
setTimeout(function(){
  if(!document.documentElement.dataset.ready) delete document.documentElement.dataset.js;
},2000);
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The boot script stamps data-js on <html> before React sees it.
    <html
      lang="en"
      className={`${archivo.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <BagProvider>
          <Bench />
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Rail />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  );
}
