"use client";

import { ReactNode, useState } from "react";
import Sidebar from "../../components/Sidebar";
import { SessionProvider } from "next-auth/react";


export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
   <div className="flex justify-center">
     <div className="w-full max-w-[1920px] ">
      
      <div className="flex flex-col md:flex-row   ">
    <SessionProvider>
        <Sidebar
        isOpen={isOpen}
        toggleSidebar={() => setIsOpen(!isOpen)}
        isMobileOpen={isMobileOpen}
        toggleMobile={() => setIsMobileOpen(!isMobileOpen)}/>

     <main
  className={`flex-1 p-6 transition-all duration-300 
    ${isOpen ? "md:ml-[220px]" : "md:ml-[60px]"}`
  }
>
  {children}
</main>
    </SessionProvider>
    </div>
    </div>
   </div>
   
  );
}