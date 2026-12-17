"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ShieldCheck, Thermometer, Truck } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const { hero } = siteConfig;
const images = hero.images;

const STAT_ICONS = {
  shield: ShieldCheck,
  truck: Truck,
  thermometer: Thermometer,
  file: FileText,
};

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex flex-col bg-sky-soft overflow-hidden z-0">
      {/* 모바일은 화면 아래 절반에 트럭 전체가 보이게, 데스크톱은 전체 화면 */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 max-lg:[@media(max-height:620px)]:h-1/3 lg:inset-0 lg:h-auto z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={images[currentImageIndex]}
              alt={`고속도로를 달리는 ${siteConfig.brand.nameKo} 운송 차량`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-right lg:object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* 모바일은 사진 윗단을 배경색에 잇고, 데스크톱은 글자가 놓이는 왼쪽만 밝게 */}
        <div className="absolute inset-x-0 -top-px h-1/3 lg:hidden bg-gradient-to-b from-sky-soft to-transparent" />
        <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-white via-white/85 via-40% to-transparent to-65%" />
      </div>

      {/* 데스크톱: 하단 고정 바 높이만큼 아래 여백을 줘서 보이는 영역 기준으로 세로 중앙 정렬 */}
      <div className="relative z-20 flex w-full flex-1 flex-col justify-start pt-28 pb-10 lg:justify-center lg:pt-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <h1 className="font-outfit font-black text-primary-navy tracking-tight break-keep">
            {hero.titleLines.map((line, i) => (
              <span
                key={i}
                className="block text-[clamp(1.5rem,7.4vw,3.625rem)] leading-[1.2]"
              >
                {line}
              </span>
            ))}
            <span className="block text-primary-orange text-[clamp(1.5rem,7.4vw,3.625rem)] leading-[1.2]">
              {hero.highlight}
            </span>
          </h1>

          <div className="mt-5 md:mt-8 max-w-2xl space-y-1.5">
            {hero.description.map((line, i) => (
              <p
                key={i}
                className="text-[15px] md:text-[18px] text-primary-navy font-medium leading-relaxed break-keep"
              >
                {line}
              </p>
            ))}
          </div>

          {/* 핵심 수치: 설명 바로 아래에 붙여 한 덩어리로 (모바일·데스크톱 공통) */}
          <div className="mt-7 md:mt-10 lg:mt-12">
            <HeroStats />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStats() {
  return (
    <dl className="grid grid-cols-3 divide-x divide-primary-navy/10 rounded-2xl bg-white py-4 shadow-lg shadow-primary-navy/10 lg:max-w-3xl lg:py-6">
      {hero.stats.map((stat) => {
        const Icon = STAT_ICONS[stat.icon];
        return (
          <div key={stat.label} className="flex items-center justify-center gap-4 px-2">
            <Icon size={34} className="hidden shrink-0 text-primary-orange md:block" aria-hidden="true" />
            <div className="flex flex-col text-center md:text-left">
              <dt className="text-[12px] md:text-[15px] font-medium text-slate-600">{stat.label}</dt>
              <dd className="font-outfit text-xl md:text-3xl font-black text-primary-navy">{stat.value}</dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
