import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import NextLink from "next/link";
import "../styles/globals.css";
import { Footer, FooterColumn, FooterLogo, FooterText, FooterLinks, FooterCopyright } from "@repo/ui";
import { ContactDialogProvider } from "./components/contact-dialog";
import { SiteHeader } from "./components/site-header";
import SmoothScroll from "./components/smooth-scroll";
import GuildEmblem from "./components/guild-emblem";
import { crafts } from "./data/queries";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});
export const metadata: Metadata = {
  title: {
    default: "The Coding Craftsman Guild",
    template: "%s | The Coding Craftsman Guild",
  },
  description: "A curated network of elite craftsmen specializing in software, cloud, design, and delivery.",
};

// Dark is the default theme. The value matches the dark --color-background
// (apps/web/styles/theme.css); the script below and HeaderThemeToggle update it
// when the visitor has chosen light.
export const viewport: Viewport = {
  themeColor: "#120E20",
};

// Runs before first paint. The page is served dark; a visitor who chose light
// (HeaderThemeToggle stores "theme" in localStorage) gets light without a flash.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="light"){var r=document.documentElement;r.setAttribute("data-theme","light");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",getComputedStyle(r).getPropertyValue("--color-background").trim())}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Reveal (motion) renders its hidden state into the HTML; without scripts, show the content. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="antialiased overflow-x-clip">
        <a
          href="#main"
          className="fixed top-0 left-xs z-60 -translate-y-full focus:translate-y-xs px-sm py-xs rounded-sm bg-surface-raised text-foreground focus:shadow-overlay transition-transform motion-reduce:transition-none"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ContactDialogProvider>
          <SiteHeader />
          <main id="main" className="-mt-header">{children}</main>
        </ContactDialogProvider>
        <Footer>
          <FooterColumn colSpan={4}>
            <FooterLogo component={GuildEmblem} label="Coding Craftsman Guild" />
            <FooterText>
              Engineered to last. A curated guild of senior practitioners building at the frontier of their disciplines.
            </FooterText>
            <FooterText>
              Company Name LLC
              <br />
              123 Main Street, Suite 100
              <br />
              Cheyenne, WY 82001, USA
              <br />
              US-based company registered in Wyoming
            </FooterText>
          </FooterColumn>
          <FooterColumn colSpan={3}>
            <FooterLinks
              as="h2"
              title="Navigate"
              linkComponent={NextLink}
              links={[
                { label: "Guild", href: "/guild" },
                { label: "Crafts", href: "/crafts" },
                { label: "Discovery", href: "/discovery" },
                { label: "Works", href: "/works" },
                { label: "Members", href: "/members" },
                { label: "Insights", href: "/insights" },
                { label: "Contact", href: "/contact" },
              ]}
            />
          </FooterColumn>
          <FooterColumn colSpan={3}>
            <FooterLinks
              as="h2"
              title="Crafts"
              linkComponent={NextLink}
              links={crafts.map((craft) => ({
                label: craft.name,
                href: `/crafts/${craft.slug}`,
              }))}
            />
          </FooterColumn>
          <FooterColumn colSpan={2}>
            <FooterLinks
              as="h2"
              title="Legal"
              linkComponent={NextLink}
              links={[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ]}
            />
          </FooterColumn>
          <FooterColumn colSpan={12}>
            <FooterCopyright>&copy; {new Date().getFullYear()} Company Name. All rights reserved.</FooterCopyright>
          </FooterColumn>
        </Footer>
      </body>
    </html>
  );
}
