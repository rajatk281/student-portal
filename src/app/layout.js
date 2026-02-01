import { Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});


export const metadata = {
  title: "Student Portal",
  description: "Complete solution for students as well as mentors",
};

export default function StudentPortalLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased `}>
        <div className='border z-10 bg-blue-300 w-full fixed flex justify-center h-[10%] items-center top-0' >
          <Header />
        </div>
        <div className="">
          <aside  className='border z-20 bg-green-400 min-h-screen w-[20%] fixed top-0 flex justify-center items-center'>
            <Sidebar />
          </aside>
          <main className='overflow-y-auto ml-[20%] mt-[4.5%] z-0 bg-red-800 min-h-screen relative'>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
