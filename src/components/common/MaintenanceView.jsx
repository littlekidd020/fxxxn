"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import BrandLogo from "@/components/common/BrandLogo";

const MaintenanceView = () => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <main className="relative min-h-screen w-full bg-noir flex flex-col justify-between overflow-hidden px-6 py-8 md:px-12 md:py-10 font-sans select-none">
      {/* Ambient Background Accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-emerald/[0.06] blur-3xl" />
        <div className="absolute -bottom-40 right-0 w-[32rem] h-[32rem] rounded-full bg-gold/[0.06] blur-3xl" />
      </div>

      {/* Top Bar — Language Toggle Only */}
      <div className="relative z-10 flex items-center justify-end w-full max-w-5xl mx-auto">
        <button
          onClick={toggleLang}
          type="button"
          className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-md border border-zen rounded-full hover:border-emerald/40 hover:bg-white transition-all text-xs font-bold tracking-widest text-[#2A2A2A] shadow-sm cursor-pointer"
        >
          <Globe size={14} className="text-emerald" />
          <span>{lang === "cn" ? "EN" : "中文"}</span>
        </button>
      </div>

      {/* Center Maintenance Card */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-xl bg-white/75 backdrop-blur-2xl border border-zen rounded-[2.5rem] p-10 md:p-16 text-center shadow-[0_30px_80px_rgba(0,0,0,0.06)] relative overflow-hidden"
        >
          {/* Subtle Top Accent Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-emerald/50 to-transparent" />

          {/* Site Logo */}
          <div className="mx-auto mb-8 w-44 h-20 md:w-56 md:h-24 flex items-center justify-center">
            <BrandLogo className="w-full h-full" />
          </div>

          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald/10 border border-emerald/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-emerald">
              {t.maintenance.badge}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#2A2A2A] tracking-tight mb-6 leading-tight">
            {t.maintenance.title}
          </h1>

          <div className="h-px w-20 mx-auto bg-gradient-to-r from-transparent via-zen to-transparent mb-6" />

          {/* Description */}
          <p className="text-sm md:text-base text-[#2A2A2A]/70 leading-relaxed max-w-md mx-auto mb-8">
            {t.maintenance.subtitle}
          </p>

          {/* Status Footer Chip */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-noir-soft/80 border border-zen text-xs tracking-[0.15em] uppercase font-semibold text-[#2A2A2A]/65">
            <Clock size={14} className="text-gold" />
            <span>{t.maintenance.status}</span>
          </div>
        </motion.div>
      </div>

      {/* Minimal Bottom Note */}
      <footer className="relative z-10 text-center">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#2A2A2A]/45 font-semibold">
          {t.maintenance.footer}
        </p>
      </footer>
    </main>
  );
};

export default MaintenanceView;
