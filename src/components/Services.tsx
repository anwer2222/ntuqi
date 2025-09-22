"use client"

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
    { title: "محادثات ذكي",url: "/laptop.png",description: "محادثات تفاعلية مع مساعد ذكي يتحدث العربية بطلاقة"},
    { title: "دروس مخصصة",url: "/resume.png", description: "دروس مخصصة حسب مستوى المتعلم (مبتدئ، متوسط، متقدم)"},
    { title: "تحليل وتصحيح",url: "/bars.png",description: "تحليل أخطاء النطق والكتابة وتصحيحها فورياً"},
    { title: "ألعاب لغوية",url: "/glasses.png",description: "ألعاب لغوية وتحديات تعليمية لتحفيز التعلم"},
    { title: "تقارير شخصية",url: "/and.png",description: "تقارير تقدم شخصية تساعدك على تتبع تطورك"},
    { title: "دعم مستمر",url: "/lamp.png",description: "دعم مستمر وتحديثات دورية للمحتوى"},
    ]
    

export default function Services() {
    return (
        <section id="services" className="max-w-full px-9 py-12 bg-secondary">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-primary">ماذا نقدم؟</h2>
                <p className="text-gray-600 mt-2">تهدف إلى جعل تعلم اللغة العربية تجربة ممتعة وسهلة للجميع</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((s, i) => (
                    <motion.div
                        key={s.title}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.12 }}
                        className="bg-white border rounded-lg p-6 text-center shadow-sm"
                    >
                        <div className="bg-accent/10 text-accent rounded-full mx-auto flex items-center justify-center mb-4">
                            <Image src={s.url} alt={s.title} height={100} width={100} className="rounded-2xl"/>
                        </div>
                        <h4 className="text-lg font-mono mb-2">{s.title}</h4>
                        <p className="text-sm text-gray-600">{s.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}