"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const { fleet } = siteConfig;

type TruckSize = (typeof fleet)[number]["size"];

// 세 카드가 같은 viewBox를 써서 차급별 크기 차이가 그대로 보인다
const TRUCKS: Record<TruckSize, { box: number; top: number; wheels: number[] }> = {
  small: { box: 92, top: 50, wheels: [28] },
  medium: { box: 150, top: 30, wheels: [34] },
  large: { box: 226, top: 14, wheels: [30, 58, 172] },
};

function TruckIllustration({ size }: { size: TruckSize }) {
  const { box, top, wheels } = TRUCKS[size];
  const cabTop = Math.max(top + 14, 34);
  const cabX = box + 8;

  return (
    <svg viewBox="0 0 300 130" className="w-full" aria-hidden="true">
      <line x1="0" y1="119" x2="300" y2="119" className="stroke-primary-navy/20" strokeWidth="2" />
      <rect x="4" y={top} width={box} height={96 - top} rx="3" className="fill-white stroke-primary-navy" strokeWidth="2.5" />
      <rect x="5" y="80" width={box - 2} height="6" className="fill-primary-orange" />
      <rect x="4" y="96" width={box + 48} height="8" className="fill-primary-navy" />
      <path
        d={`M${cabX} ${cabTop + 5} q0 -5 5 -5 h22 q6 0 8 6 l8 24 q3 3 3 8 V100 H${cabX} Z`}
        className="fill-primary-navy"
      />
      <path d={`M${cabX + 16} ${cabTop + 7} h11 q3 0 4 3 l6 18 h-21 Z`} className="fill-sky-soft" />
      <rect x={cabX + 39} y="86" width="6" height="6" rx="1" className="fill-primary-orange" />
      {[...wheels, cabX + 25].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="106" r="12" className="fill-primary-navy stroke-white" strokeWidth="2" />
          <circle cx={cx} cy="106" r="4.5" className="fill-white" />
        </g>
      ))}
    </svg>
  );
}

export default function FleetSection() {
  return (
    <section id="fleet" className="bg-white py-20 md:py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-10 md:mb-14">
          <h2 className="text-[22px] md:text-[44px] font-outfit font-black text-primary-navy tracking-tight break-keep">
            화물에 맞는 <span className="text-primary-orange">무진동 차량</span>
          </h2>
          <p className="mt-3 md:mt-4 text-[15px] md:text-[18px] leading-relaxed text-slate-600 break-keep">
            1톤부터 10톤 이상까지 장비의 크기와 중량에 맞춰 배차합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {fleet.map((truck, idx) => (
            <motion.article
              key={truck.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="overflow-hidden rounded-2xl border border-primary-navy/10"
            >
              <div className="bg-sky-soft px-6 pt-8 pb-5">
                <TruckIllustration size={truck.size} />
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-2xl md:text-3xl font-black tracking-tight text-primary-navy">
                  {truck.name}
                </h3>
                <p className="mt-2 text-[15px] md:text-base text-slate-600 break-keep">
                  {truck.summary}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {truck.cargo.map((cargo) => (
                    <li key={cargo} className="flex items-center gap-2.5 text-[15px] font-bold text-primary-navy break-keep">
                      <Check size={18} strokeWidth={3} className="shrink-0 text-primary-orange" aria-hidden="true" />
                      {cargo}
                    </li>
                  ))}
                </ul>
                {!!truck.specs?.length && (
                  <dl className="mt-6 space-y-2 border-t border-primary-navy/10 pt-5 text-[15px]">
                    {truck.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <dt className="text-slate-600">{spec.label}</dt>
                        <dd className="font-bold text-primary-navy tabular-nums">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 text-[15px] md:text-base font-bold text-primary-navy underline decoration-primary-orange decoration-2 underline-offset-8 transition-colors hover:text-primary-orange break-keep"
        >
          어떤 차량이 맞을지 모르겠다면 상담해 보세요
          <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
