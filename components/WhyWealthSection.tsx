"use client";

import Image from "next/image";
import spiralImage from "@/assets/spiral.webp";
import { whyWealthCards } from "@/data";

export function WhyWealthSection() {
  return (
    <section className="space-y-12 pb-10 pt-8">
      <div className="space-y-3 text-center">
        <h2 className="text-[36px] font-semibold tracking-[-0.03em] text-[#2d558a] [font-family:Inter,sans-serif]">
          Why Your Wealth Grows Faster With WealthUp
        </h2>
        <p className="text-[18px] text-[#355b8d] ">
          A smarter investment approach combining expert-curated opportunities,
          dynamic portfolio adjustments, and tax-efficient strategies.
        </p>
      </div>

      <div className="flex justify-between">
        {whyWealthCards.map((card) => (
          <div
            key={card.id}
            className="group relative   h-[260px] w-[325px] overflow-hidden rounded-[20px] border border-white/70 bg-[rgba(248,250,252,0.35)] px-6 pb-10 pt-8 shadow-[0_10px_26px_rgba(59,112,177,0.12)] backdrop-blur-[16px]"
          >
            <div className="absolute inset-y-0 left-4 right-4 origin-top scale-y-0 bg-[#294F7C] transition-transform duration-500 ease-out group-hover:scale-y-100" />
            <div className="absolute left-5 right-5 top-0 min-h-[80px] overflow-hidden rounded-b-[20px] px-4 py-3 text-center text-[20px] font-semibold text-white">
              <div className="absolute inset-0 overflow-hidden rounded-b-[20px]">
                <div className="card-drift h-full w-full bg-[#294F7C]" />
              </div>

              <span className="relative z-10">{card.title}</span>
            </div>
            <div className="relative mt-8 h-full overflow-hidden rounded-[18px] w-full">
              <p className="absolute inset-0 z-10 flex items-center justify-center px-8 text-center text-[16px] leading-[1.35] text-white opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="relative overflow-hidden rounded-[50px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.5),rgba(218,234,251,0.6))] p-12 shadow-[0_14px_30px_rgba(59,112,177,0.15)]">
        <Image
          src={spiralImage}
          alt=""
          aria-hidden="true"
          fill
          className="object-cover opacity-100"
          sizes="1040px"
        />
        <div className="absolute inset-0 " />
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="text-[36px] font-semibold text-[#2d558a] [font-family:Inter,sans-serif]">
              Your Goals Deserve a Plan
            </h3>
            <p className="mt-2 text-[16px] text-[#355b8d]">
              Start your personalized investment roadmap in minutes.
            </p>
          </div>
          <button
            type="button"
            className="flex h-[60px] w-[400px] justify-center items-center gap-3 rounded-full bg-[linear-gradient(90deg,#4A90E2,#294F7C)]  text-[20px] font-semibold text-white shadow-[0_8px_18px_rgba(45,94,163,0.35)]"
          >
            Create your investment plan
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
