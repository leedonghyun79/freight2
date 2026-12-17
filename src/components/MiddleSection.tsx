"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Droplets, PackageCheck, ShieldCheck, Truck } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "적재물 파손 보장보험 10억 가입",
    description:
      "적재물 배상책임보험 10억에 가입해 운송 중 사고가 나도 보상받을 수 있습니다.",
  },
  {
    icon: Droplets,
    title: "완벽한 항습(제습) 시스템",
    description:
      "실시간 습도계와 제습 전용장비로 운행 중은 물론 시동을 끈 정차 중에도 제습하고, 운송이 끝나면 데이터 로그를 드립니다.",  },
  {
    icon: Truck,
    title: "무진동화물차주 네트워크",
    description:
      "1톤, 5톤, 10톤 이상 전국 무진동 특수차 차주와 배차를 직접 공유해 빠르게 배차합니다.",
  },
  {
    icon: PackageCheck,
    title: "제품안전포장 및 완충시스템",
    description:
      "정전기 방지 포장과 완충 스펀지 결박으로 제품을 보호합니다. 미술품·문화재 전문 포장팀도 운영합니다.",
  },
];

export default function MiddleSection() {
  return (
    <section
      id="about"
      className="relative z-10 bg-white py-20 md:py-28 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <div className="flex flex-col gap-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary-navy font-outfit font-black tracking-tight leading-[1.25] text-[clamp(1.25rem,7.2vw,1.625rem)] md:text-[44px] lg:text-[30px] xl:text-[40px] break-keep"
            >
              고가의 장비,
              <br />
              <span className="text-primary-orange">그 가치를</span> 그대로 전합니다.
            </motion.h2>
            <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-2xl">
              <Image
                src="/images/20260311_102859.jpg"
                alt="파란 보호 포장과 완충재로 감싸 적재함에 결박한 정밀장비"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="h-full"
              >
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary-navy/[0.06] bg-surface p-6 md:p-8 transition-transform duration-300 ease-out hover:-translate-y-1">
                  {/* 호버 시 은은한 그림자 (opacity만 전환) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-[0_18px_40px_-18px_rgba(7,26,64,0.25)] transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <item.icon
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="relative mb-5 md:mb-6 h-11 w-11 md:h-12 md:w-12 text-primary-orange"
                  />

                  <h3 className="relative text-primary-navy text-[17px] md:text-[19px] font-bold leading-snug tracking-tight mb-3 break-keep">
                    {item.title}
                  </h3>
                  <p className="relative text-slate-600 text-[15px] leading-[1.7] break-keep">
                    {item.description}
                  </p>

                  {/* 하단 오렌지 라인 (transform만 전환) */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-primary-orange transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
