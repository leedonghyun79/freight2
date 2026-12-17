"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, CheckCheck, X, ChevronRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { trackConversion } from "@/lib/track";
import { PRIVACY_TEXT } from "@/lib/privacy";

const { contact } = siteConfig;

const formatPhoneNumber = (value: string) => {
  const n = value.replace(/[^\d]/g, "");
  if (n.length <= 3) return n;
  if (n.length <= 7) return `${n.slice(0, 3)}-${n.slice(3)}`;
  return `${n.slice(0, 3)}-${n.slice(3, 7)}-${n.slice(7, 11)}`;
};

const fieldClass =
  "h-12 rounded-lg bg-surface border border-primary-navy/15 px-3.5 text-sm text-primary-navy placeholder:text-slate-500 focus:outline-none focus:border-primary-orange focus:bg-white transition-colors";

const CONTACT_TAGLINE = "부담 갖지 마시고 언제든 전화주시면 빠른 상담 가능합니다.";

export default function StickyCtaBar() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.phone.replace(/[^\d]/g, "");
    if (digits.length < 10 || digits.length > 11) {
      alert("올바른 연락처를 입력해 주세요. (예: 010-1234-5678)");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startLoc: "", endLoc: "", item: "", quantity: "" }),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        trackConversion();
        setForm({ name: "", phone: "", message: "" });
        setDone(true);
        setTimeout(() => setDone(false), 5000);
      } else {
        alert(result.error || "접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      }
    } catch {
      alert("연결 오류가 발생했습니다. 네트워크 상태를 확인해 주세요.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40">
        {/* 모바일·태블릿: 화면을 가리지 않는 한 줄 버튼 */}
        <div className="lg:hidden grid grid-cols-[1fr_1fr_1.4fr] bg-white border-t border-primary-navy/10 shadow-[0_-6px_20px_rgba(11,37,89,0.12)] pb-[env(safe-area-inset-bottom)]">
          <a
            href={`tel:${contact.phoneTel}`}
            onClick={() => trackConversion()}
            className="h-16 flex items-center justify-center gap-2 text-[15px] font-bold text-primary-navy"
          >
            <PhoneCall size={18} aria-hidden="true" />
            전화
          </a>
          <a
            href={contact.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion()}
            className="h-16 flex items-center justify-center gap-2 bg-[#FEE500] text-[15px] font-bold text-[#3c1e1e]"
          >
            <MessageCircle size={18} fill="currentColor" aria-hidden="true" />
            카톡
          </a>
          <a
            href="#contact-form"
            className="h-16 flex items-center justify-center gap-1 bg-primary-orange text-[15px] font-bold text-white"
          >
            견적 문의
            <ChevronRight size={18} aria-hidden="true" />
          </a>
        </div>

        {/* 데스크톱: 한 줄 빠른 견적 폼 */}
        <div className="hidden lg:block bg-white border-t border-primary-navy/10 shadow-[0_-8px_28px_rgba(11,37,89,0.12)]">
          <div className="max-w-7xl mx-auto px-12 py-5">
            {done ? (
              <div className="h-12 flex items-center gap-2.5 text-primary-navy">
                <CheckCheck size={22} className="text-primary-orange" />
                <span className="text-sm sm:text-base font-bold">
                  견적 문의가 접수되었습니다. 담당자가 빠르게 연락드리겠습니다.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-nowrap items-center gap-x-3"
              >
                {/* Title + consent (lg+) */}
                <div className="flex shrink-0 flex-col items-start justify-center pr-4 mr-1 border-r border-primary-navy/10">
                  <span className="text-primary-navy font-black text-base tracking-tight">
                    빠른 견적 문의
                  </span>
                  <Consent onOpen={() => setShowPrivacy(true)} />
                </div>

                {/* Inputs */}
                <input
                  type="text"
                  placeholder="이름"
                  autoComplete="off"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`${fieldClass} min-w-0 w-32 shrink-0`}
                />
                <input
                  type="tel"
                  placeholder="연락처"
                  required
                  maxLength={13}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: formatPhoneNumber(e.target.value) })}
                  className={`${fieldClass} min-w-0 w-44 flex-none`}
                />
                <input
                  type="text"
                  placeholder="운송 품목, 출발지·도착지"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${fieldClass} min-w-0 w-full flex-1`}
                />
                <button
                  type="submit"
                  disabled={sending}
                  className={`h-12 shrink-0 justify-center px-6 rounded-lg font-bold text-sm sm:text-base text-white flex items-center gap-1.5 transition-colors shadow-md ${
                    sending ? "bg-gray-500 cursor-not-allowed" : "bg-primary-orange hover:bg-accent-orange"
                  }`}
                >
                  {sending ? "전송 중" : "신청하기"}
                  {!sending && <ChevronRight size={18} />}
                </button>


                {/* Contact (xl+) */}
                <a
                  href={`tel:${contact.phoneTel}`}
                  onClick={() => trackConversion()}
                  className="hidden xl:flex flex-col justify-center items-end shrink-0 pl-5 ml-1 border-l border-primary-navy/10 group"
                >
                  <span className="flex items-center gap-1.5 text-primary-navy font-black text-base tracking-tight group-hover:text-primary-orange transition-colors">
                    <PhoneCall size={16} className="text-primary-orange" />
                    상담문의 {contact.phoneDisplay}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium whitespace-nowrap">
                    {CONTACT_TAGLINE}
                  </span>
                </a>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Privacy modal */}
      <AnimatePresence>
        {showPrivacy && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacy(false)}
              className="absolute inset-0 bg-primary-navy/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl md:rounded-3xl shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden relative z-10 flex flex-col mx-4"
            >
              <div className="p-6 md:p-8 border-b border-gray-50 flex items-center justify-between">
                <h3 className="text-lg md:text-xl font-black text-primary-navy">개인정보 처리방침</h3>
                <button
                  onClick={() => setShowPrivacy(false)}
                  className="w-9 h-9 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto bg-gray-50/50 flex-1">
                <div className="text-xs md:text-sm text-gray-600 leading-relaxed whitespace-pre-wrap break-keep">
                  {PRIVACY_TEXT}
                </div>
              </div>
              <div className="p-6 md:p-8 border-t border-gray-50 text-center">
                <button
                  onClick={() => setShowPrivacy(false)}
                  className="w-full md:w-auto px-10 py-4 bg-primary-navy text-white font-black rounded-xl md:rounded-2xl hover:bg-black transition-all"
                >
                  확인했습니다
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function Consent({ onOpen }: { onOpen: () => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer mt-1 group/consent">
      <input type="checkbox" required className="peer sr-only" />
      <span className="w-4 h-4 border border-slate-400 rounded bg-white peer-checked:bg-primary-orange peer-checked:border-primary-orange transition-colors flex items-center justify-center shrink-0">
        <CheckCheck size={11} className="text-white scale-0 peer-checked:scale-100 transition-transform" />
      </span>
      <span className="text-[11px] text-slate-600 font-medium group-hover/consent:text-primary-navy transition-colors">
        개인정보처리방침 동의
      </span>
      <button
        type="button"
        onClick={onOpen}
        className="text-[11px] text-slate-500 underline underline-offset-2 hover:text-primary-orange transition-colors"
      >
        상세보기
      </button>
    </label>
  );
}
