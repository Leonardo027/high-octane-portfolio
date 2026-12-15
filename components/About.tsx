"use client";
import { Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const aboutCopy = {
    pt: {
        quoteTop: "Hardware é o corpo.",
        quoteBottom: "Código é a alma.",
        body: "Meu objetivo não é apenas escrever linhas de código, mas criar sistemas que interagem com o mundo real. Da automação de um quarto via ESP32 à arquitetura de um software complexo, busco a união perfeita entre a lógica digital e a engenharia física.",
    },
    en: {
        quoteTop: "Hardware is the body.",
        quoteBottom: "Code is the soul.",
        body: "My goal isn't just to write lines of code, but to build systems that interact with the real world. From room automation powered by ESP32 to complex software architecture, I pursue the seamless bridge between digital logic and physical engineering.",
    },
};

export default function About() {
    const { lang } = useLanguage();
    const t = aboutCopy[lang];

    return (
        <section className="py-24 bg-black relative overflow-hidden border-y border-white/10">

            {/* Background sutil */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50" />

            <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-neon/10 text-neon mb-8">
                    <Zap size={24} />
                </div>

                <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-8 text-white leading-tight">
                    &ldquo;{t.quoteTop} <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-green-400">{t.quoteBottom}</span>&rdquo;
                </h2>

                <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-mono">
                    {t.body}
                </p>
            </div>
        </section>
    );
}
