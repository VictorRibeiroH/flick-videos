"use client"

import { Logo } from "../ui/Logo"
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs"
import Link from "next/link"

export function Navbar() {
  return (
    <div className="w-full h-12 sm:h-14 md:h-16 lg:h-[84px] absolute left-0 top-0 flex justify-center items-center z-20 px-6 sm:px-8 md:px-12 lg:px-0">
      <div className="w-full h-0 absolute left-0 top-6 sm:top-7 md:top-8 lg:top-[42px] border-t border-[rgba(55,50,47,0.12)] shadow-[0px_1px_0px_white]"></div>

      <div className="w-full max-w-[calc(100%-32px)] sm:max-w-[calc(100%-48px)] md:max-w-[calc(100%-64px)] lg:max-w-[700px] lg:w-[700px] h-10 sm:h-11 md:h-12 py-1.5 sm:py-2 px-3 sm:px-4 md:px-4 pr-2 sm:pr-3 bg-[#F7F5F3] backdrop-blur-sm shadow-[0px_0px_0px_2px_white] overflow-hidden rounded-[50px] flex justify-between items-center relative z-30">
        <div className="flex justify-center items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {/* Logo */}
          <div className="flex justify-start items-center mt-2">
            <Logo width={90} height={28} className="w-[70px] sm:w-[85px] md:w-[90px] h-auto" />
          </div>
          
          {/* Menu Links - Desktop only */}
          <div className="hidden sm:flex justify-start items-center gap-2 sm:gap-3 md:gap-4 lg:gap-4">
            <button className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] hover:text-[#37322F] text-xs md:text-[13px] font-medium leading-[14px] font-sans transition-colors cursor-pointer">
              Funcionalidades
            </button>
            <button className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] hover:text-[#37322F] text-xs md:text-[13px] font-medium leading-[14px] font-sans transition-colors cursor-pointer">
              Preços
            </button>
            <button className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] hover:text-[#37322F] text-xs md:text-[13px] font-medium leading-[14px] font-sans transition-colors cursor-pointer">
              FAQ
            </button>
          </div>
        </div>
        
        {/* Auth Buttons */}
        <div className="h-6 sm:h-7 md:h-8 flex justify-start items-center gap-2 sm:gap-3">
          <SignedOut>
            <Link href="/sign-in">
              <button className="px-2 sm:px-3 md:px-[14px] py-1 sm:py-[6px] bg-white hover:bg-[#f9f8f7] shadow-[0px_1px_2px_rgba(55,50,47,0.12)] overflow-hidden rounded-full flex justify-center items-center transition-colors cursor-pointer">
                <div className="flex flex-col justify-center text-[#37322F] text-xs md:text-[13px] font-medium leading-5 font-sans">
                  Entrar
                </div>
              </button>
            </Link>
            <Link href="/sign-up" className="hidden sm:block">
              <button className="px-2 sm:px-3 md:px-[14px] py-1 sm:py-[6px] bg-[#37322F] hover:bg-[#49423D] shadow-[0px_1px_2px_rgba(55,50,47,0.12)] overflow-hidden rounded-full flex justify-center items-center transition-colors cursor-pointer">
                <div className="flex flex-col justify-center text-white text-xs md:text-[13px] font-medium leading-5 font-sans">
                  Criar conta
                </div>
              </button>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
              <button className="px-2 sm:px-3 md:px-[14px] py-1 sm:py-[6px] bg-white hover:bg-[#f9f8f7] shadow-[0px_1px_2px_rgba(55,50,47,0.12)] overflow-hidden rounded-full flex justify-center items-center transition-colors cursor-pointer">
                <div className="flex flex-col justify-center text-[#37322F] text-xs md:text-[13px] font-medium leading-5 font-sans">
                  Dashboard
                </div>
              </button>
            </Link>
            <div className="flex items-center">
              <UserButton 
                appearance={{
                  elements: {
                    avatarBox: "w-7 h-7 sm:w-8 sm:h-8"
                  }
                }}
                afterSignOutUrl="/"
              />
            </div>
          </SignedIn>
        </div>
      </div>
    </div>
  )
}
