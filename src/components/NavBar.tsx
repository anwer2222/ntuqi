"use client"

import Link from "next/link";
import Image from "next/image";
// import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "./ui/button";


interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}


const NavbarSidebar = ({ open,onOpenChange} : Props) => {
    const items = [
        {
            href: "/",
            children: "About"
        },
        {
            href: "/#section-features",
            children: "Team"
        },
        {
            href: "/services",
            children: "Services"
        },
        {
            href: "/contact",
            children: "Contact"
        }
    ]

    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="left"
          className="p-0 transition-none bg-sidebar-foreground text-white"
          >
          <SheetHeader className="p-4 border-b items-center justify-center">
            <Image src="/logo-v.png" width={150} height={150} alt=""/>
          <div className="flex items-center">
              <SheetTitle className="text-white">
                Menu
              </SheetTitle>
          </div>
          </SheetHeader>
          <ScrollArea>
            {items.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => onOpenChange(false)} className="w-full text-left p-4 hover:bg-accent hover:text-white flex items-center text-base font-medium">
                  {item.children}
              </Link>
            ))}
            <div className="flex justify-center items-center border-t p-10">
            <Button onClick={() => { }} className={`relative min-w-[200px] inline-flex items-center justify-center px-6 py-[18px] overflow-hidden font-medium transition duration-300 ease-out rounded-sm shadow-xl group cursor-pointer`}>
                        <span className="absolute inset-0 w-full h-full bg-primary">
                        </span>
                        <span className="absolute bottom-0 right-0 block w-72 h-72 mb-32 mr-4 transition duration-500 origin-bottom-left transform rotate-45 translate-x-24 bg-primary-foreground rounded-full opacity-20 group-hover:rotate-90 ease"></span>
                        <span className="relative text-white font-bold text-sm uppercase tracking-[1px]">
                            Login
                        </span>
                    </Button>
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>  
    )
}

export default NavbarSidebar