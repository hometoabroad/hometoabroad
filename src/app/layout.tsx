import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import ClientLayout from "@/components/client-layout";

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
  title: "Home To Abroad — Study Abroad, Migration, Work Permit & Hajj Umrah Consultants in Dhaka",
  description:
    "Your trusted partner for study abroad, skilled migration, work permits, tourist visas, and Hajj & Umrah services from Dhaka, Bangladesh. Expert guidance for Australia, New Zealand, Malaysia, Italy, Austria, Czech Republic, Malta, and Hungary. Start Here, Live Global.",
  keywords: [
    "study abroad Bangladesh",
    "migration consultant Dhaka",
    "skilled migration",
    "work permit",
    "tourist visa Bangladesh",
    "Hajj Umrah packages Bangladesh",
    "Australia study visa",
    "New Zealand migration",
    "Malaysia education",
    "Italy study abroad",
    "Austria work permit",
    "Czech Republic visa",
    "Malta education",
    "Hungary work permit",
    "IELTS",
    "visa consultant Dhaka",
    "Home To Abroad",
    "permanent residency",
    "PR application",
  ],
  authors: [{ name: "Home To Abroad" }],
  icons: {
    icon: "/images/logo-main.png",
  },
  openGraph: {
    title: "Home To Abroad — Start Here, Live Global",
    description:
      "Expert guidance for study abroad, skilled migration, work permits, tourist visas, and Hajj & Umrah from Dhaka, Bangladesh.",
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
        <ClientLayout>{children}</ClientLayout>
        <Toaster />
      </body>
    </html>
  );
}
