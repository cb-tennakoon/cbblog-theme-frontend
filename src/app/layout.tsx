import type { Metadata } from "next";
//google font
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({subsets: ['latin']})

export const metadata: Metadata = {
  title: "NextJs WordPress Headless",
  description: "Simple headless website...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} 
        antialiased
        overflow-y-scroll
        bg-[url('/background.jpg')]
        bg-cover
        bg-no-repeat
        bg-fixed
        bg-top
        `
      }
      >
        <div className="max-w-[780px] p-4 md:p-10 mx-auto bg-background min-h-screen">
          {children}
        </div>
        
      </body>
    </html>
  );
}
