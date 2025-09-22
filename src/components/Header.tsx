"use client"
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
// import MixButton from "./mixButton";
import { Button } from "./ui/button";
import NavbarSidebar from "./NavBar";
// import { useMutation, useQuery, Authenticated, Unauthenticated } from "convex/react";
// import { SignInButton, UserButton } from "@clerk/nextjs";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    // const { isFormOpen, setIsFormOpen } = useValue();

    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <Image src="/logo-ntuq.png" alt="Logo" width={150} height={150} />
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/">Home</Link>
                    <div className="relative group">
                        <button className="flex items-center gap-1">Pages ▾</button>
                        <div className="absolute top-full left-0 mt-2 bg-white border rounded shadow-md w-48 p-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                            <Link href="/about" className="block px-2 py-1 rounded hover:bg-gray-50">About Us</Link>
                            <Link href="/team" className="block px-2 py-1 rounded hover:bg-gray-50">Our Team</Link>
                            <Link href="/services" className="block px-2 py-1 rounded hover:bg-gray-50">Our Services</Link>
                            <Link href="/contact" className="block px-2 py-1 rounded hover:bg-gray-50">Contact Us</Link>
                        </div>
                    </div>
                    <Link href="/contact">Contact Us</Link>
                </nav>

                <div className="flex items-center gap-4">
                    {/* <MixButton className="hidden md:block" text="Login"/> */}
                    {/* <Unauthenticated>
                        <div className="hidden md:block" >
                            <SignInButton>
                                <span className={`relative min-w-[200px] inline-flex items-center justify-center px-6 py-[18px] overflow-hidden font-medium transition duration-300 ease-out rounded-sm shadow-xl group cursor-pointer`}>
                                    <span className="absolute inset-0 w-full h-full bg-primary">
                                    </span>
                                    <span className="absolute bottom-0 right-0 block w-72 h-72 mb-32 mr-4 transition duration-500 origin-bottom-left transform rotate-45 translate-x-24 bg-primary-foreground rounded-full opacity-20 group-hover:rotate-90 ease"></span>
                                    <span className="relative text-white font-bold text-sm uppercase tracking-[1px]">
                                        Login
                                    </span>
                                </span>
                            </SignInButton>
                        </div>
                    </Unauthenticated>
                    <Authenticated> */}
                        <Link className="hidden md:block" href="/db" >
                            <Button className={`relative min-w-[200px] inline-flex items-center justify-center px-6 py-[18px] overflow-hidden font-medium transition duration-300 ease-out rounded-sm shadow-xl group cursor-pointer`}>
                                <span className="absolute inset-0 w-full h-full bg-primary">
                                </span>
                                <span className="absolute bottom-0 right-0 block w-72 h-72 mb-32 mr-4 transition duration-500 origin-bottom-left transform rotate-45 translate-x-24 bg-primary-foreground rounded-full opacity-20 group-hover:rotate-90 ease"></span>
                                <span className="relative text-white font-bold text-sm uppercase tracking-[1px]">
                                    Dashboard
                                </span>
                            </Button>
                        </Link>
                        {/* <UserButton />
                    </Authenticated> */}
                    <button
                        className="md:hidden p-2 rounded hover:bg-gray-100"
                        // onClick={() => setOpen((s) => !s)}
                        onClick={() => setIsSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <NavbarSidebar open={isSidebarOpen} onOpenChange={setIsSidebarOpen} />

            {/* {open && (
                <div className="md:hidden border-t bg-white">
                    <div className="px-4 py-4 space-y-2">
                        <Link href="/" className="block">Home</Link>
                        <Link href="/about" className="block">About Us</Link>
                        <Link href="/team" className="block">Our Team</Link>
                        <Link href="/services" className="block">Services</Link>
                        <Link href="/contact" className="block">Contact</Link>
                    </div>
                </div>
            )} */}
        </header>
    );
}