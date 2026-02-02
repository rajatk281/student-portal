
'use client'

import { Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useState, useEffect} from "react";
import metad from "@/components/Metadata";
import { ThemeProvider } from "next-themes";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const metadata = metad()


export default function StudentPortalLayout({ children }) {
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(true);   // laptop
      } else {
        setIsSidebarOpen(false);  // mobile
      }
    };

    handleResize(); // run once
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} font-sans antialiased overflow-hidden`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <div className={` z-30 bg-sidebar border-b border-neutral-600 fixed flex justify-center h-16 right-0 items-center duration-300 ease-in-out top-0 ${ isSidebarOpen? 'md:w-4/5 w-1/2' : ' w-full'}`} >
          <Header toggle={()=>setIsSidebarOpen(!isSidebarOpen)} />
        </div>
        <div className="">
          <aside className=''>
            <Sidebar isOpen={isSidebarOpen} />
          </aside>
          <main className={`mt-16 z-0 duration-300 ease-in-out bg-sidebar h-screen justify-center items-center ${isSidebarOpen? "ml-72":'ml-0'}`}>
            {children}
          </main>
        </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
