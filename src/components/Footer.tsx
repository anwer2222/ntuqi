"use client"

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-sidebar-foreground text-white">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex justify-center md:items-start items-center flex-col">
                    <Image src="/logo-v.png" alt="Logo white" width={160} height={45} />
                    <p className="mt-4 text-gray-300">
                    انضم إلى آلاف المتعلمين حول العالم وابدأ رحلتك مع اللغة العربية بطريقة لم تعهدها من قبل. نُطُق — حيث تتحول اللغة إلى تجربة ذكية.
                    </p>
                </div>

                <div>
                    <h5 className="font-semibold mb-3">Help</h5>
                    <nav className="space-y-2 text-gray-300">
                        <Link href="/faq">FAQs</Link><br />
                        <Link href="/services">Services</Link><br />
                        <Link href="/contact">Contact Us</Link><br />
                        <Link href="/blog">News & Blog</Link>
                    </nav>
                </div>

                <div>
                    <h5 className="font-semibold mb-3">Get In Touch</h5>
                    <p className="text-gray-300">14 E 12th St, Jeddah, MK 10007, Saudi Arabia</p>
                    <p className="mt-2 text-gray-300">
                        <Link href="mailto:hi@company.com" className="underline">dreptecc@gmail.com</Link>
                    </p>
                    <p className="mt-1 text-gray-300">
                        <Link href="tel:+12345678910" className="underline">0523 567 8910</Link>
                    </p>
                </div>
            </div>

            <div className="border-t border-gray-800 text-center py-4">
                <p className="text-sm text-gray-300">Dreptec © 2025. All Rights Reserved.</p>
            </div>
        </footer>
    );
}

