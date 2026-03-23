import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import AuthProvider from "@/components/AuthProvider";
import Navbar from "@/components/shared/Navbar";
import { Toaster } from "sonner";
import Chatbot from "@/components/shared/Chatbot";

export const metadata: Metadata = {
  title: "PrintPackJobs",
  description: "Job Portal for the Printing and Packaging Industry",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Chatbot />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
