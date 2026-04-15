import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Home To Abroad — Expert Migration & Study Abroad Consultants",
  description:
    "Your trusted partner for study visas, skilled migration, and PR programs. Expert guidance for Canada, UK, Australia, USA. 10,000+ students helped with 95% success rate.",
  keywords: [
    "study abroad",
    "migration",
    "PR",
    "permanent residency",
    "Canada immigration",
    "UK study visa",
    "Australia skilled migration",
    "USA visa",
    "IELTS",
    "visa consultant",
    "Home To Abroad",
  ],
  authors: [{ name: "Home To Abroad" }],
  icons: {
    icon: "/images/logo-main.png",
  },
  openGraph: {
    title: "Home To Abroad — Your Future Begins Here",
    description:
      "Expert guidance for study visas, skilled migration, and PR programs. Start your global journey with confidence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
