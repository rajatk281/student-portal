
'use client'

import { Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useState } from "react";
import metad from "@/components/Metadata";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

const metadata = metad()


export default function StudentPortalLayout({ children }) {
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased overflow-hidden`}>
          <div className={`border z-30 bg-blue-300 fixed flex justify-center h-[10%] right-0 items-center top-0 ${ isSidebarOpen? 'w-[40%] md:w-[80%]' : ' w-full'}`} >
          <Header toggle={()=>setIsSidebarOpen(!isSidebarOpen)} />
        </div>
        <div className="">
          <aside className=''>
            <Sidebar isOpen={isSidebarOpen} />
          </aside>
          <main className={`overflow-hidden mt-[4.5%] z-0 bg-red-400 h-screen flex-1 justify-center items-center ${isSidebarOpen? "ml-[20%]":'ml-0'}`}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
