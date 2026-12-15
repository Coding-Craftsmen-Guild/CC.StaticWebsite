import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import NextImage from "next/image";
import NextLink from "next/link";
import "../styles/globals.css";
import {
  Footer,
  FooterColumn,
  FooterLogo,
  FooterText,
  FooterLinks,
  FooterCopyright,
} from "@repo/ui";
import { SiteHeader } from "./components/site-header";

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
  description:
    "A curated network of elite craftsmen specializing in software, cloud, design, and delivery.",
};

// Matches --color-background in each theme (apps/web/styles/theme.css).
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0edf8" },
    { media: "(prefers-color-scheme: dark)", color: "#150F2E" },
  ],
};

const LogoImage = ({ className }: { className?: string }) => (
  <NextImage
    src="/imagery/logo.webp"
    alt=""
    width={40}
    height={40}
    className={className}
  />
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable}`}
      data-theme="light"
    >
      <body className={`antialiased`}>
        <a
          href="#main"
          className="fixed top-0 left-xs z-60 -translate-y-full focus:translate-y-xs px-sm py-xs rounded-md bg-surface-raised text-foreground focus:shadow-overlay transition-transform motion-reduce:transition-none"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="-mt-header">
          {children}
        </main>
        <Footer>
          <FooterColumn colSpan={4}>
            <FooterLogo component={LogoImage} title="Company Name" />
            <FooterText>
              Engineered to last. A curated guild of senior practitioners
              building at the frontier of their disciplines.
            </FooterText>
            <FooterText>
              Company Name LLC<br />
              123 Main Street, Suite 100<br />
              Cheyenne, WY 82001, USA<br />
              US-based company registered in Wyoming
            </FooterText>
          </FooterColumn>
            <FooterColumn colSpan={3}>
            <FooterLinks
              title="Navigate"
              linkComponent={NextLink}
              links={[
              { label: "Guild", href: "#" },
              { label: "Crafts", href: "#" },
              { label: "Works", href: "#" },
              { label: "Members", href: "#" },
              { label: "Insights", href: "#" },
              ]}
            />
            </FooterColumn>
            <FooterColumn colSpan={3}>
            <FooterLinks
              title="Crafts"
              linkComponent={NextLink}
              links={[
              { label: "Software Craft", href: "#" },
              { label: "Cloud Craft", href: "#" },
              { label: "Intelligence Craft", href: "#" },
              { label: "Native Craft", href: "#" },
              { label: "Experience Craft", href: "#" },
              ]}
            />
            </FooterColumn>
            <FooterColumn colSpan={2}>
            <FooterLinks
              title="Legal"
              linkComponent={NextLink}
              links={[
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
              ]}
            />
            </FooterColumn>
            <FooterColumn colSpan={12}>
            <FooterCopyright>
              &copy; {new Date().getFullYear()} Company Name. All rights reserved.
            </FooterCopyright>
            </FooterColumn>
        </Footer>
      </body>
    </html>
  );
}
