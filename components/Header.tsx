import logo from "@/assets/wealthup-logo.svg";
import Image from "next/image";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0  z-50">
      <div className="w-full rounded-b-[20px] bg-[rgba(240,244,245,0.2)] backdrop-blur-[30px] border-b border-[#CFE6F733]">
        <div className="mx-auto flex h-[100px] w-full max-w-[1040px] items-center justify-between px-5 lg:px-0">
          <div className="relative pl-3 text-[21px] font-medium tracking-[-0.04em] text-[#5b626d]">
            <Image src={logo} alt="wealthup logo" />
          </div>

          <button
            type="button"
            className="flex h-10 w-[120px] items-center justify-center rounded-[40px] border border-[#a7cdf3] bg-[rgba(248,250,252,0.2)] text-[16px] font-medium text-[#244f82] shadow-[0_4px_10px_0_rgba(74,144,226,0.45)] backdrop-blur-[10px] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
