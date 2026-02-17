import { SignedIn, SignedOut } from "@clerk/nextjs"
import Link from "next/link"

export function HeroSection() {
  return (
    <div className="pt-16 sm:pt-20 md:pt-24 lg:pt-[216px] pb-8 sm:pb-12 md:pb-16 flex flex-col justify-start items-center px-2 sm:px-4 md:px-8 lg:px-0 w-full sm:pl-0 sm:pr-0 pl-0 pr-0">
      <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col justify-center items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
        {/* Badge/Tag */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white shadow-[0px_1px_3px_rgba(55,50,47,0.12)] rounded-full mb-2 sm:mb-3">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[#37322F] text-xs sm:text-sm font-medium font-sans">
            Gestão profissional para seu time
          </span>
        </div>

        <div className="self-stretch rounded-[3px] flex flex-col justify-center items-center gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          <div className="w-full max-w-[748.71px] lg:w-[748.71px] text-center flex justify-center flex-col text-[#37322F] text-[28px] xs:text-[32px] sm:text-[42px] md:text-[58px] lg:text-[84px] font-semibold leading-[1.05] sm:leading-[1.1] md:leading-[1.15] lg:leading-[1.1] font-serif px-2 sm:px-4 md:px-0">
            Estatísticas profissionais
            <br />
            <span className="bg-gradient-to-r from-[#37322F] via-[#37322F] to-[#605A57] bg-clip-text text-transparent">
              para sua pelada
            </span>
          </div>
          <div className="w-full max-w-[540px] lg:w-[540px] text-center flex justify-center flex-col text-[rgba(55,50,47,0.75)] text-base sm:text-lg md:text-xl leading-[1.5] sm:leading-[1.55] md:leading-[1.6] lg:leading-[1.65] font-sans px-2 sm:px-4 md:px-0 font-normal">
            Rankings, cards de jogadores e estatísticas completas.
            <br className="hidden sm:block" />
            Transforme sua pelada em um{" "}
            <span className="font-semibold text-[#37322F]">campeonato profissional.</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[497px] lg:w-[497px] flex flex-col justify-center items-center gap-4 sm:gap-5 relative z-10 mt-8 sm:mt-10 md:mt-12 lg:mt-14">
        <div className="backdrop-blur-[8.25px] flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
          <SignedOut>
            <Link href="/sign-up">
              <button className="group h-11 sm:h-12 md:h-[52px] px-7 sm:px-9 md:px-12 lg:px-14 py-2.5 sm:py-3 relative bg-[#37322F] hover:bg-[#2F2A28] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset,0px_4px_12px_rgba(55,50,47,0.25)] hover:shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.12)_inset,0px_6px_16px_rgba(55,50,47,0.35)] overflow-hidden rounded-full flex justify-center items-center cursor-pointer transition-all duration-300 transform hover:scale-[1.02]">
                <div className="w-24 sm:w-28 md:w-32 lg:w-48 h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0.08)] to-[rgba(0,0,0,0.15)] mix-blend-overlay"></div>
                <div className="flex items-center gap-2 justify-center text-white text-sm sm:text-base md:text-[16px] font-semibold leading-5 font-sans relative z-10">
                  Criar time grátis
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </button>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <button className="group h-11 sm:h-12 md:h-[52px] px-7 sm:px-9 md:px-12 lg:px-14 py-2.5 sm:py-3 relative bg-[#37322F] hover:bg-[#2F2A28] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset,0px_4px_12px_rgba(55,50,47,0.25)] hover:shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.12)_inset,0px_6px_16px_rgba(55,50,47,0.35)] overflow-hidden rounded-full flex justify-center items-center cursor-pointer transition-all duration-300 transform hover:scale-[1.02]">
                <div className="w-24 sm:w-28 md:w-32 lg:w-48 h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0.08)] to-[rgba(0,0,0,0.15)] mix-blend-overlay"></div>
                <div className="flex items-center gap-2 justify-center text-white text-sm sm:text-base md:text-[16px] font-semibold leading-5 font-sans relative z-10">
                  Ir para Dashboard
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </button>
            </Link>
          </SignedIn>
        </div>
        
        {/* Subtle info text */}
        <p className="text-[rgba(55,50,47,0.6)] text-xs sm:text-sm font-normal font-sans text-center">
          Sem cartão de crédito • Configure em 2 minutos
        </p>
      </div>

      <div className="absolute top-[232px] sm:top-[248px] md:top-[264px] lg:top-[320px] left-1/2 transform -translate-x-1/2 z-0 pointer-events-none">
        <img
          src="/mask-group-pattern.svg"
          alt=""
          className="w-[936px] sm:w-[1404px] md:w-[2106px] lg:w-[2808px] h-auto opacity-30 sm:opacity-40 md:opacity-50 mix-blend-multiply"
          style={{
            filter: "hue-rotate(15deg) saturate(0.7) brightness(1.2)",
          }}
        />
      </div>
    </div>
  )
}
