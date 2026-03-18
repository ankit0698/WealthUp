"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import { backers, growthOptions } from "@/data";

function OptionIcon({
  symbol,
  active,
  rotate = true,
}: {
  symbol: StaticImageData;
  active?: boolean;
  rotate?: boolean;
}) {
  return (
    <Image
      src={symbol}
      style={{ transform: rotate ? "rotate(-5deg)" : "rotate(0deg)" }}
      alt=""
      className={`rounded-full p-2 h-10 w-10 object-cover border transition-all duration-1000 ease-in-out ${
        active
          ? "border-white/80 bg-white/95 text-[#4d709e]"
          : "border-[#4a90e2] bg-[rgba(255,255,255,0.75)] text-[#31598d]"
      }`}
    />
  );
}

function FloatingOptionCard({
  title,
  icon,
  active,
}: {
  title: string;
  icon: StaticImageData;
  active: boolean;
}) {
  return (
    <div className="relative h-[105px] w-[205px]">
      <div
        style={{ transform: "rotate(-30.96deg)" }}
        className="relative h-full w-full"
      >
        <div
          className={`absolute inset-0 z-10 -translate-x-[6px] translate-y-[6px] rounded-[20px] border transition-colors duration-500 ${
            active
              ? "border-[#3f5f86] bg-[#294F7C]"
              : "border-[#5b9cf1] bg-[#ffffff]"
          }`}
        />
        <div
          className={`absolute inset-0 z-20 flex items-center  gap-2 overflow-hidden rounded-[20px] border px-5 transition-all duration-500  ${
            active
              ? "border-[#8096ae] border-y bg-[#294F7C] scale-[1.02]"
              : "border-[#4A90E2] bg-[#ffffff]"
          }`}
        >
          <div className="relative z-10 h-12 w-16 ">
            <OptionIcon symbol={icon} active={active} />
          </div>
          <div
            className={`relative z-10 text-center text-[20px] font-semibold ${
              active ? "text-white" : "text-[#2d558a]"
            }`}
          >
            {title}
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailPanel({
  title,
  body,
  icon,
  active,
}: {
  title: string;
  body: string;
  icon: StaticImageData;
  active: boolean;
}) {
  return (
    <div className="relative min-h-[222px] flex-1 flex flex-col justify-between overflow-hidden px-7 py-7">
      <div className="relative z-10 flex items-center gap-4">
        <OptionIcon symbol={icon} active={active} rotate={false} />
        <h3
          className={`text-[20px] font-semibold transition-colors duration-1000 ease-in-out ${
            active ? "text-white" : "text-[#294F7C]"
          }`}
        >
          {title}
        </h3>
      </div>
      <p
        className={`relative z-10 mt-9 max-w-[250px] text-[16px] leading-[1.15] transition-colors duration-1000 ease-in-out ${
          active ? "text-white" : "text-[#294F7C]"
        }`}
      >
        {body}
      </p>
    </div>
  );
}

export function GrowthSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex(
        (currentIndex) => (currentIndex + 1) % growthOptions.length
      );
    }, 2000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="space-y-16 pt-4">
      <div className="rounded-[26px] border border-white/70 bg-[rgba(255,255,255,0.22)] px-[57px] py-[41px] shadow-[0_18px_34px_rgba(59,112,177,0.12)] backdrop-blur-[18px]">
        <h3 className="text-center text-[18px] font-semibold text-[#355b8d]">
          Backed By
        </h3>
        <div className="mt-5 flex items-center justify-between gap-6">
          {backers.map((backer) => (
            <div
              key={backer.name}
              className="flex  flex-1 items-center justify-center"
            >
              <Image
                src={backer.image}
                alt={backer.name}
                className={` object-contain h-[72px] w-[88px] `}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-12 pb-6">
        <div className="space-y-3 text-center">
          <h2 className="text-[36px] font-semibold tracking-[-0.03em] text-[#2d558a] [font-family:Inter,sans-serif]">
            Multiple ways to grow your wealth
          </h2>
          <p className="text-[20px] text-[#355b8d]">
            Diversified investment options selected and optimized by WealthUp.
          </p>
        </div>

        <div className="flex items-center justify-center gap-16 py-8">
          {growthOptions.map((option, index) => (
            <FloatingOptionCard
              key={option.id}
              title={option.floatingTitle ?? option.title}
              icon={option.icon}
              active={index === activeIndex}
            />
          ))}
        </div>

        <div className="relative grid overflow-hidden rounded-[20px] border border-[#4A90E2] bg-[rgba(248,250,252,0.2)] shadow-[0_10px_30px_rgba(74,144,226,0.1)] backdrop-blur-[18px] lg:grid-cols-3">
          <div
            className="absolute inset-y-0 left-0 w-full rounded-l-[20px] bg-[#294F7C] transition-transform duration-1000 ease-in-out lg:w-1/3"
            style={{
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
          {growthOptions.map((option, index) => (
            <DetailPanel
              key={option.id}
              title={option.title}
              body={option.body}
              icon={option.icon}
              active={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
