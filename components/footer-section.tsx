import { Logo } from "./ui/Logo"

export default function FooterSection() {
  return (
    <div className="w-full flex flex-col justify-start items-center border-t border-[rgba(55,50,47,0.12)]">
      {/* Main Footer Content */}
      <div className="w-full max-w-[1060px] px-6 py-12 md:py-16 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
        {/* Left Side - Brand */}
        <div className="flex flex-col justify-start items-start gap-6 md:max-w-[320px]">
          <Logo width={90} height={90} />
          <div className="flex flex-col gap-3">
            <div className="text-[#49423D] text-base font-medium leading-6 font-sans">
              Gestão profissional para seu time
            </div>
            <div className="text-[rgba(73,66,61,0.60)] text-sm font-normal leading-6 font-sans">
              Estatísticas, rankings, cards de jogadores e muito mais para levar sua pelada ao próximo nível.
            </div>
          </div>
        </div>

        {/* Right Side - Navigation */}
        <div className="flex flex-row gap-12 md:gap-16 lg:gap-20">
          {/* Produto Column */}
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="text-[rgba(73,66,61,0.50)] text-xs font-semibold uppercase tracking-wider leading-4 font-sans">
              Produto
            </div>
            <div className="flex flex-col justify-start items-start gap-3">
              <a href="#funcionalidades" className="text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                Funcionalidades
              </a>
              <a href="#precos" className="text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                Preços
              </a>
            </div>
          </div>

          {/* Suporte Column */}
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="text-[rgba(73,66,61,0.50)] text-xs font-semibold uppercase tracking-wider leading-4 font-sans">
              Suporte
            </div>
            <div className="flex flex-col justify-start items-start gap-3">
              <a href="#faq" className="text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                FAQ
              </a>
              <a href="#contato" className="text-[#49423D] text-sm font-normal leading-5 font-sans cursor-pointer hover:text-[#37322F] transition-colors">
                Contato
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Decorative Pattern */}
      <div className="w-full border-t border-[rgba(55,50,47,0.12)] relative overflow-hidden">
        {/* Diagonal Pattern Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden opacity-30">
          <div className="w-full h-full relative">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="absolute h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                style={{
                  top: `${i * 16 - 60}px`,
                  left: "-100%",
                  width: "300%",
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="w-full max-w-[1060px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
          <div className="text-[rgba(73,66,61,0.60)] text-sm font-normal leading-5 font-sans text-center md:text-left">
            © {new Date().getFullYear()} Flick Videos. Todos os direitos reservados.
          </div>
          <div className="text-[rgba(73,66,61,0.70)] text-sm font-normal leading-5 font-sans">
            Criado por{" "}
            <a
              href="https://cinzastudio.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#37322F] font-medium hover:underline transition-all"
            >
              Cinza Studio
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
