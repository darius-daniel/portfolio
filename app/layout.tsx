'use client';

import './globals.css';
import { fira_code } from './lib/fonts';
import Footer from './ui/footer';
import Header from './ui/header';
import { useState } from 'react';
import Menu from './ui/menu';
import { usePathname } from 'next/navigation';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [showMenu, setShowMenu] = useState(false);
  const pathname = usePathname();

  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body
        className={`${fira_code.className} flex flex-col subpixel-antialiased bg-primary-2 text-white h-dvh max-w-h-dvh border-0.5 border-ash relative`}
      >
        <Header
          showMenu={{ value: showMenu, setValue: setShowMenu }}
          pathname={pathname}
        />
        {showMenu ? (
          <Menu
            showMenu={{ value: showMenu, setValue: setShowMenu }}
            pathname={pathname}
          />
        ) : (
          children
        )}
        <Footer />
      </body>
    </html>
  );
}
