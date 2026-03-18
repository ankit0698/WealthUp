import type { StaticImageData } from "next/image";

import amfiLogo from "@/assets/amfi.webp";
import arrowIcon from "@/assets/arrow.svg";
import briefcaseIcon from "@/assets/briefcase.svg";
import carImage from "@/assets/car.webp";
import companyLogo from "@/assets/irdai.png";
import customImage from "@/assets/dart.png";
import dpiitLogo from "@/assets/dpit.png";
import fileIcon from "@/assets/file.svg";
import homeImage from "@/assets/House.webp";
import lensIcon from "@/assets/magnifying-glass.svg";
import nvidiaLogo from "@/assets/nvidia-icon.svg";
import personIcon from "@/assets/person-chalkboard.svg";
import razorpayLogo from "@/assets/razorpay-icon.svg";
import startupIndiaLogo from "@/assets/startupindia.png";
import travelImage from "@/assets/plane.webp";
import wadhwaniLogo from "@/assets/wadhwani.png";

export const trustAvatars = [
  { src: "https://i.pravatar.cc/80?img=12", alt: "User avatar 1" },
  { src: "https://i.pravatar.cc/80?img=32", alt: "User avatar 2" },
  { src: "https://i.pravatar.cc/80?img=5", alt: "User avatar 3" },
];

export const goalCards: Array<{
  title: string;
  tone: string;
  image: StaticImageData;
  alt: string;
}> = [
  {
    title: "Car",
    tone: "shadow-[0_10px_24px_rgba(74,144,226,0.18)]",
    image: carImage,
    alt: "Car goal",
  },
  {
    title: "Travel",
    tone: "shadow-[0_10px_24px_rgba(74,144,226,0.1)]",
    image: travelImage,
    alt: "Travel goal",
  },
  {
    title: "Home",
    tone: "shadow-[0_10px_24px_rgba(74,144,226,0.1)]",
    image: homeImage,
    alt: "Home goal",
  },
  {
    title: "Custom",
    tone: "shadow-[0_10px_24px_rgba(74,144,226,0.1)]",
    image: customImage,
    alt: "Custom goal",
  },
];

export const backers: Array<{
  name: string;
  image: StaticImageData;
  className: string;
}> = [
  {
    name: "SEBI Registered",
    image: companyLogo,
    className: "max-h-[38px] max-w-[110px]",
  },
  { name: "DPIIT", image: dpiitLogo, className: "max-h-[58px] max-w-[150px]" },
  {
    name: "Startup India",
    image: startupIndiaLogo,
    className: "max-h-[34px] max-w-[170px]",
  },
  {
    name: "NVIDIA",
    image: nvidiaLogo,
    className: "max-h-[76px] max-w-[130px]",
  },
  {
    name: "Razorpay",
    image: razorpayLogo,
    className: "max-h-[34px] max-w-[160px]",
  },
  { name: "AMFI", image: amfiLogo, className: "max-h-[42px] max-w-[120px]" },
  {
    name: "Wadhwani",
    image: wadhwaniLogo,
    className: "max-h-[48px] max-w-[150px]",
  },
];

export const growthOptions: Array<{
  id: string;
  floatingTitle: string;
  title: string;
  icon: StaticImageData;
  body: string;
}> = [
  {
    id: "mutual-funds",
    floatingTitle: "Mutual\nFunds",
    title: "Mutual Funds",
    icon: arrowIcon,
    body: "Professionally managed portfolios designed to grow your wealth over the long term. Diversified across sectors and asset classes to balance risk and returns.",
  },
  {
    id: "bonds",
    floatingTitle: "Bonds",
    title: "Bonds",
    icon: fileIcon,
    body: "Stable income-generating investments for predictable and steady returns. Ideal for investors seeking lower volatility and consistent cash flow.",
  },
  {
    id: "invoice-discounting",
    floatingTitle: "Invoice\nDiscounting",
    title: "Invoice Discounting",
    icon: briefcaseIcon,
    body: "Access short-term investment opportunities backed by verified business invoices. Earn attractive returns while supporting real business transactions.",
  },
];

export const whyWealthCards = [
  {
    id: "handpicked",
    title: "Handpicked Investments",
    description:
      "Every investment opportunity is analysed across 100+ parameters, including risk, consistency, and long-term performance. Only the most reliable and goal-aligned investments make it into your portfolio.",
  },
  {
    id: "opportunities",
    title: "Capitalizing on Opportunities",
    description:
      "Markets move constantly, and static portfolios miss opportunities. We continuously monitor market conditions and recommend timely portfolio adjustments to improve returns while managing risk.",
  },
  {
    id: "tax",
    title: "Optimized for Tax Efficiency",
    description:
      "Your investment strategy is designed to deliver the highest possible post-tax returns. We optimize asset allocation and investment choices to reduce unnecessary tax impact over time.",
  },
];

export const howItWorksSteps: Array<{
  id: string;
  title: string;
  body: string;
  icon: StaticImageData;
}> = [
  {
    id: "define",
    title: "Define Your Goal",
    body: "Start by defining what you want to achieve whether it's buying a car, travelling, or building long-term wealth. Tell us the goal amount and timeline, and we'll create a personalized investment plan to help you get there.",
    icon: lensIcon,
  },
  {
    id: "setup",
    title: "Setup Your Investment Account",
    body: "Complete a simple and secure account setup with quick KYC verification. This allows you to invest seamlessly through regulated platforms and start building your portfolio.",
    icon: personIcon,
  },
  {
    id: "curated-opportunities",
    title: "Invest in Curated Opportunities",
    body: "Access carefully selected investment opportunities across mutual funds, bonds, and other assets. Each investment is chosen to align with your goals and optimize long-term returns.",
    icon: lensIcon,
  },
  {
    id: "aim",
    title: "AIM (Adaptive Investment Model)",
    body: "As your portfolio grows, our Adaptive Investment Model adjusts the asset allocation automatically. This helps improve returns while keeping your investments aligned with your goals.",
    icon: personIcon,
  },
];
