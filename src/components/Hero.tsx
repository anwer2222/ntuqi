"use client"

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="bg-primary-foreground">
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-extrabold text-primary mb-4 font-sans"
                    >
                        نُطُق اي — أول منصة ذكية لتعليم اللغة العربية
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-gray-600 mb-6"
                    >
                       أول منصة تعليمية تعتمد على الذكاء الاصطناعي لتعليم اللغة العربية بطريقة تفاعلية، ذكية، وشخصية.
                    </motion.p>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                        <Link href="#services" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-md font-medium hover:opacity-95">
                            Learn more
                        </Link>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* <motion.div
                        initial={{ scale: 0.98, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="rounded-lg overflow-hidden shadow-lg"
                    >
                    </motion.div> */}
                        <Image src="/female_university.png" alt="Team" width={700} height={800} className="object-cover" />

                    <motion.div
                        initial={{ x: 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute -bottom-6 left-6 bg-accent text-accent-foreground rounded-md px-4 py-3 shadow-lg w-36"
                    >
                        <div className="text-2xl font-bold">٥+</div>
                        <div className="text-sm">سنوات خبرة</div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}