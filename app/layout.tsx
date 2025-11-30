import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800"],
});

export const metadata: Metadata = {
  title: "Saaransh - AI Powered Document Summarizer",
  description:
    "Saaransh – an AI-powered tool that summarizes articles, PDFs, and documents with precision. Get accurate, concise summaries instantly and boost your productivity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
        <Header />
       <main className="flex-1">{children}</main>
        <Footer />
        </div>
      </body>
    </html>
  );
}
