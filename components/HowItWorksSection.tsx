"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import mobileIcon from "@/assets/mobile-icon.webp";
import { howItWorksSteps } from "@/data";

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stepCount = howItWorksSteps.length;

  useEffect(() => {
    const stickyTop = 150;
    const overlapTrigger = 140;
    let frameId = 0;

    const updateActiveCard = () => {
      let nextIndex = 0;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const { top } = card.getBoundingClientRect();
        if (top <= stickyTop + overlapTrigger) {
          nextIndex = index;
        }
      });

      setActiveIndex(nextIndex);
      frameId = 0;
    };

    const requestUpdate = () => {
      if (frameId !== 0) return;
      frameId = window.requestAnimationFrame(updateActiveCard);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <section className="space-y-10 pb-16 pt-10">
      <div className="space-y-2 text-center">
        <h2 className="text-[36px] font-semibold tracking-[-0.03em] text-[#2d558a] [font-family:Inter,sans-serif]">
          How it Works?
        </h2>
        <p className="text-[20px] text-[#355b8d]">
          India&apos;s most intelligent investment platform
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-[1040px]">
        <div className="flex flex-col">
          {howItWorksSteps.map((step, index) => (
            <div
              key={step.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`relative ${
                index === 0
                  ? "h-[560px]"
                  : "-mt-[140px] h-[560px]"
              } ${index === stepCount - 1 ? "pb-[120px]" : ""}`}
            >
              <div
                className={`sticky top-[150px] transition-opacity duration-500 ease-in-out ${
                  activeIndex > index
                    ? "pointer-events-none opacity-0"
                    : "opacity-100"
                }`}
                style={{
                  zIndex: index + 10,
                }}
              >
                <div className="rounded-[26px] border border-[#5b9cf1] bg-[linear-gradient(90deg,rgba(255,255,255,0.85)_0%,rgba(210,233,252,0.9)_100%)] px-10 py-10 shadow-[0_16px_32px_rgba(59,112,177,0.18)]">
                  <div className="grid gap-10 md:grid-cols-[1fr_280px] md:items-center">
                    <div className="space-y-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#294F7C] bg-[rgba(255,255,255,0.7)] text-[20px] font-semibold text-[#2d558a]">
                        <Image
                          src={step.icon}
                          alt=""
                          aria-hidden="true"
                          className="h-6 w-6 object-contain"
                        />
                      </div>
                      <h3 className="text-[24px] font-semibold text-[#2d558a]">
                        {step.title}
                      </h3>
                      <p className="max-w-[520px] text-[20px] leading-[1.4] text-[#355b8d]">
                        {step.body}
                      </p>
                      <div className="mt-6 flex items-center gap-2">
                        {Array.from({ length: stepCount }).map(
                          (_, barIndex) => {
                            const isActiveBar = activeIndex === barIndex;
                            const baseClass =
                              "h-[8px] rounded-full transition-all duration-500 ease-in-out";

                            if (index === 0) {
                              return (
                                <span
                                  key={barIndex}
                                  className={`${baseClass} ${
                                    isActiveBar
                                      ? "w-[260px] bg-[#2d558a]"
                                      : "w-[56px] bg-[#d7e7f8]"
                                  }`}
                                />
                              );
                            }

                            return (
                              <span
                                key={barIndex}
                                className={`${baseClass} ${
                                  isActiveBar
                                    ? "w-[260px] bg-[#2d558a]"
                                    : "w-[56px] bg-transparent"
                                }`}
                              />
                            );
                          }
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-center">
                      <Image
                        src={mobileIcon}
                        alt=""
                        aria-hidden="true"
                        className="h-[310px] w-[204px] object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
