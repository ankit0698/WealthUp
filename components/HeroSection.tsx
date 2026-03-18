import Image, { type StaticImageData } from "next/image";

import carImage from "@/assets/car.webp";
import { goalCards, trustAvatars } from "@/data";

function GoalTile({
  title,
  tone,
  image,
  alt,
}: {
  title: string;
  tone: string;
  image: StaticImageData;
  alt: string;
}) {
  return (
    <div
      className={`flex h-[100px] w-[180px] items-center justify-between rounded-[20px] bg-[rgba(248,250,252,0.2)] px-4 backdrop-blur-[18px] ${tone}`}
    >
      <div className="flex h-full items-center">
        <Image
          src={image}
          alt={alt}
          className="h-[60px]  w-[60px] object-contain"
        />
      </div>
      <span className="text-[20px] font-medium text-[#2c558a]">{title}</span>
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
}: {
  label: string;
  value: string;
  min: string;
  max: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[#2f5a92]">
        <span className="text-[17px]">{label}</span>
        <span className="text-[17px] font-semibold">{value}</span>
      </div>
      <div className="relative h-[10px] w-[220px] rounded-[20px] bg-[linear-gradient(90deg,#4a90e2_0%,#294f7c_34%,#eaf4fb_34%,#eaf4fb_100%)]">
        <div className="absolute left-[32%] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border-[3px] border-[#6aa6ef] bg-[#1e4f92] shadow-[0_0_0_1px_rgba(255,255,255,0.7)_inset]" />
      </div>
      <div className="flex items-center justify-between text-[13px] text-[#7b97b8]">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="grid gap-12 lg:grid-cols-[494px_507px] lg:gap-[39px] lg:items-start">
      <div className="w-full space-y-8 lg:w-[494px]">
        <div className="inline-flex h-[32px] w-[280px] items-center gap-2 rounded-[20px] bg-[#FFFFFF4D] border border-white ">
          <div className="flex -space-x-2 ">
            {trustAvatars.map((avatar) => (
              <Image
                key={avatar.src}
                src={avatar.src}
                alt={avatar.alt}
                width={28}
                height={28}
                className="h-7 w-7 rounded-full border-2  object-cover"
              />
            ))}
          </div>
          <span className="text-[14px] italic leading-none text-[#5a6d85]">
            Trusted by over 2,000 users
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="w-[494px] text-[56px] font-bold leading-[100%] tracking-[0] text-[#2c558a] [font-family:Inter,sans-serif]">
            Plan your life goals.{" "}
            <span className="text-[#4a8be7]">
              We&apos;ll plan the investments.
            </span>
          </h1>
          <p className="w-[464px] pt-8 text-[20px] font-normal leading-[100%] tracking-[0] text-[#294f7c]">
            WealthUp helps you achieve goals through personalised goal based
            investing.
          </p>
        </div>

        <div className="grid w-fit grid-cols-2 gap-x-7 gap-y-7">
          {goalCards.map((card) => (
            <GoalTile
              key={card.title}
              title={card.title}
              tone={card.tone}
              image={card.image}
              alt={card.alt}
            />
          ))}
        </div>
      </div>

      <div className="relative flex w-full flex-col gap-7 pt-0 lg:w-[507px] lg:pt-2">
        <div className="w-[507px] rounded-[40px] border border-[#4a90e2] bg-[rgba(248,250,252,0.2)] p-8 shadow-[0_4px_24px_10px_rgba(74,144,226,0.25)] lg:h-[338px]">
          <h2 className="text-center text-[16px] font-semibold text-[#2e5a93]">
            Buy a car
          </h2>
          <div className="flex justify-between pt-2">
            <div className="flex flex-col justify-between">
              <SliderRow
                label="Car price"
                value="₹ 20L"
                min="₹ 5L"
                max="₹ 1cr"
              />
              <SliderRow label="Time to buy" value="5 years" min="" max="" />

              <button
                type="button"
                className="flex h-[40px] w-[220px] items-center justify-center gap-3 rounded-[30px] border border-[#4a90e2] bg-[linear-gradient(180deg,#cfe6f7_0%,#eaf4fb_100%)] text-[18px] font-semibold text-[#2d578d]"
              >
                <span>Let&apos;s get your car</span>
                <Image
                  src={carImage}
                  alt=""
                  aria-hidden="true"
                  className="h-[14px] w-[28px] object-contain scale-x-[-1]"
                />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center gap-4">
              <div className="h-[80px] w-[180px] rounded-[15px] border border-[#4a90e2] bg-[rgba(255,255,255,0.72)] px-6 py-3 text-center shadow-[inset_4px_4px_4px_rgba(74,144,226,0.25)]">
                <p className="text-[14px] text-[#41689e]">Lump Sum</p>
                <p className="mt-2 text-[24px] font-semibold text-[#2d578d]">
                  ₹ 11.3L
                </p>
              </div>
              <span className="text-[18px] text-[#5c7ca6]">OR</span>
              <div className="h-[80px] w-[180px] rounded-[15px] border border-[#4a90e2] bg-[rgba(255,255,255,0.72)] px-6 py-3 text-center shadow-[inset_4px_4px_4px_rgba(74,144,226,0.25)]">
                <p className="text-[14px] text-[#41689e]">Monthly SIP</p>
                <p className="mt-2 text-[24px] font-semibold text-[#2d578d]">
                  ₹ 24k
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative ml-auto flex w-[403.22px] items-end justify-center lg:mr-[18px]">
          <Image
            src={carImage}
            alt="Car"
            className="relative h-[173.01px] w-[403.22px] object-contain drop-shadow-[0_22px_38px_rgba(22,92,157,0.28)]"
            priority
          />
          <div className="absolute -bottom-2 h-[50px] w-[507px] rounded-full bg-[#00395166] blur-[24px]" />
        </div>
      </div>
    </section>
  );
}
