import type { Metadata } from "next";
import { Source_Sans_3 as FontSans, Noto_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from '@/components/common/Header';
import Footer from "@/components/common/Footer";
import { ClerkProvider } from "@clerk/nextjs";
const playfairDisplayHeading = Playfair_Display({subsets:['latin'],variable:'--font-heading'});

const notoSans = Noto_Sans({subsets:['latin'],variable:'--font-sans'});



export const metadata: Metadata = {
  title: "Sommaire - AI Powered PDF summarization",
  description: "Save hours of reading time. Transform lengthy PDFs into clear, accurate summaries in seconds with our advanced AI technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", notoSans.variable, playfairDisplayHeading.variable)}
    >

      <body className="min-h-full flex flex-col">
        <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        </div>
      </body>
    </html>
    </ClerkProvider>
  );
}
