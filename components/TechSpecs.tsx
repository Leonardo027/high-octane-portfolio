"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server, Cpu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const specsData = {
    pt: {
        sectionTag: "ESPECIFICAÇÕES DO SISTEMA",
        headingPrimary: "Arsenal",
        headingAccent: "Técnico",
        specs: [
            {
                category: "INTERFACE / FRONT-END",
                icon: Layout,
                items: [
                    "React.js / Next.js",
                    "TypeScript & JavaScript (ES6+)",
                    "Tailwind CSS",
                    "HTML5 & CSS3 Semântico",
                    "Aplicações Mobile",
                    "Interfaces Industriais (IHM)",
                ],
                status: "OPTIMIZED",
            },
            {
                category: "SYSTEM LOGIC / BACK-END",
                icon: Server,
                items: [
                    "Node.js / Express.js",
                    "Java & C / C++",
                    "Python (Firmware & Automação)",
                    "POO, SOLID & Lógica de Programação",
                    "Testes de Software & QA",
                    "Engenharia de Software",
                ],
                status: "STABLE",
            },
            {
                category: "DATABASE / INFRA",
                icon: Database,
                items: [
                    "SQL / MySQL",
                    "Git, GitHub & Vercel",
                    "Linux & Windows (Suporte N1/N2)",
                    "APIs RESTful",
                    "Redes (TCP/IP, Wi-Fi, Cabeamento)",
                    "Cibersegurança & LGPD",
                    "Gestão de Projetos",
                ],
                status: "RUNNING",
            },
            {
                category: "HARDWARE / IOT LAB",
                icon: Cpu,
                items: [
                    "RP2040 / ESP32 / Arduino (C++ & Python)",
                    "PCB Design (KiCad) & CAD 3D (Fusion 360)",
                    "Automação Residencial",
                    "Eletrônica & Soldagem",
                    "Protocolos (MQTT / Serial / I2C)",
                    "Integração com IIoT",
                    "KMK Firmware",
                ],
                status: "ACTIVE",
            },
        ],
    },
    en: {
        sectionTag: "SYSTEM SPECIFICATIONS",
        headingPrimary: "Technical",
        headingAccent: "Arsenal",
        specs: [
            {
                category: "INTERFACE / FRONT-END",
                icon: Layout,
                items: [
                    "React.js / Next.js",
                    "TypeScript & JavaScript (ES6+)",
                    "Tailwind CSS",
                    "Semantic HTML5 & CSS3",
                    "Mobile Applications",
                    "Industrial Interfaces (HMI)",
                ],
                status: "OPTIMIZED",
            },
            {
                category: "SYSTEM LOGIC / BACK-END",
                icon: Server,
                items: [
                    "Node.js / Express.js",
                    "Java & C / C++",
                    "Python (Firmware & Automation)",
                    "OOP, SOLID & Algorithms",
                    "Software Testing & QA",
                    "Software Engineering",
                ],
                status: "STABLE",
            },
            {
                category: "DATABASE / INFRA",
                icon: Database,
                items: [
                    "SQL / MySQL",
                    "Git, GitHub & Vercel",
                    "Linux & Windows (L1/L2 Support)",
                    "RESTful APIs",
                    "Networking (TCP/IP, Wi-Fi, Cabling)",
                    "Cybersecurity & LGPD",
                    "Project Management",
                ],
                status: "RUNNING",
            },
            {
                category: "HARDWARE / IOT LAB",
                icon: Cpu,
                items: [
                    "RP2040 / ESP32 / Arduino (C++ & Python)",
                    "PCB Design (KiCad) & 3D CAD (Fusion 360)",
                    "Home Automation",
                    "Electronics & Soldering",
                    "Protocols (MQTT / Serial / I2C)",
                    "IIoT Integration",
                    "KMK Firmware",
                ],
                status: "ACTIVE",
            },
        ],
    },
};

export default function TechSpecs() {
    const { lang } = useLanguage();
    const t = specsData[lang];

    return (
        <section id="specs" className="py-24 relative bg-void">
            {/* Título da Seção */}
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex items-center gap-4 mb-4">
                    <div className="h-[1px] w-12 bg-neon" />
                    <h2 className="text-neon font-mono tracking-widest text-sm">{t.sectionTag}</h2>
                </div>
                <h3 className="text-4xl md:text-5xl font-bold italic uppercase text-white">
                    {t.headingPrimary} <span className="text-gray-600">{t.headingAccent}</span>
                </h3>
            </div>

            {/* Grid de Cards */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {t.specs.map((spec, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative p-8 border border-white/10 bg-white/5 hover:border-neon/50 transition-colors overflow-hidden"
                    >
                        {/* Efeito de Hover (Scanline) */}
                        <div className="absolute inset-0 bg-neon/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-black/50 border border-white/10 rounded">
                                    <spec.icon className="text-neon" size={24} />
                                </div>
                                <span className="text-[10px] font-mono border border-neon/30 text-neon px-2 py-1 rounded bg-neon/10">
                                    {spec.status}
                                </span>
                            </div>

                            <h4 className="text-xl font-bold mb-4 font-mono text-white">{spec.category}</h4>

                            <ul className="space-y-2">
                                {spec.items.map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-gray-400 font-mono text-sm">
                                        <span className="w-1.5 h-1.5 bg-neon/50" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
