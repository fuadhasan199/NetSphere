import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/page";
import Footer from "@/components/footer/page";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NetSphere ISP",
  description: "NetSphere ISP is a cutting-edge internet service provider that delivers high-speed, reliable, and secure internet connectivity to homes and businesses. Our mission is to empower our customers with seamless online experiences, innovative solutions, and exceptional customer support. With a focus on technology and customer satisfaction, NetSphere ISP is committed to connecting communities and enhancing digital lifestyles.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >   
      <body className="min-h-full flex flex-col">
         <SessionProvider>

        
         <Navbar />
         <div className="flex-1">
             {children} 
         </div>
      
         <Footer></Footer> 
          </SessionProvider>
        </body>
    </html>
  );
}
