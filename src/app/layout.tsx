import type { Metadata } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { Caveat, Noto_Serif_Bengali, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SearchDialog } from "@/components/SearchDialog";

const satoshi = localFont({
  src: "../../public/fonts/satoshi-variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-pixelify",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mahbuburrahman-art.vercel.app"),
  title: "Mahbubur Rahman · Visual Designer & Artist",
  description:
    "Mahbubur Rahman, Visual Designer & Visual Artist in Dhaka, Bangladesh. Brand Identity, Editorial Publications, Bangla Typography & Illustration.",
  icons: {
    icon: "/images/mahbub-mark.svg",
  },
  openGraph: {
    title: "Mahbubur Rahman · Visual Designer & Artist",
    description:
      "Visual Designer & Artist based in Dhaka. Brand identity, editorial publications, Bangla typography, calligraphy, and digital art.",
    type: "website",
    images: [
      {
        url: "/images/mahbub/profile-photo.jpg",
        width: 400,
        height: 400,
        alt: "Mahbubur Rahman — Visual Designer & Artist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/mahbub/profile-photo.jpg"],
  },
};

const themeScript = `
  try {
    if (localStorage.getItem("portfolio-theme") === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${satoshi.variable} ${GeistMono.variable} ${notoBengali.variable} ${pixelify.variable} ${caveat.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <SearchDialog />
        </ThemeProvider>
      </body>
    </html>
  );
}
