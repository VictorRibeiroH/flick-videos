import { Badge } from "./Badge"
import { DecorativeLinesExtended } from "./DecorativeLines"
import SmartSimpleBrilliant from "../smart-simple-brilliant"
import YourWorkInSync from "../your-work-in-sync"
import EffortlessIntegration from "../effortless-integration-updated"
import NumbersThatSpeak from "../numbers-that-speak"

export function BentoGridSection() {
  return (
    <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
      {/* Header Section */}
      <div className="self-stretch px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
        <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
          <Badge
            icon={
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none" />
                <rect x="7" y="1" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none" />
                <rect x="1" y="7" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none" />
                <rect x="7" y="7" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none" />
              </svg>
            }
            text="Funcionalidades"
          />
          <div className="w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
            Tudo que você precisa para gerenciar seu time
          </div>
          <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
            Da escalação aos rankings, todas as ferramentas para transformar
            <br />
            sua pelada em uma experiência profissional.
          </div>
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="self-stretch flex justify-center items-start">
        <DecorativeLinesExtended />

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
          {/* Top Left - Smart. Simple. Brilliant. */}
          <div className="border-b border-r-0 md:border-r border-[rgba(55,50,47,0.12)] p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">
                Cards e stories automáticos para cada jogador
              </h3>
              <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">
                Card personalizado com foto, posição e estatísticas. E quando fizer gol? Story pronto automaticamente para compartilhar nas redes. Visual profissional que deixa todos motivados.
              </p>
            </div>
            <div className="w-full flex-1 flex items-center justify-center overflow-hidden gap-2 sm:gap-3">
              {/* Card do Jogador */}
              <div className="flex-1 h-[200px] sm:h-[250px] md:h-[300px] rounded-lg overflow-hidden shadow-sm">
                <img 
                  src="/landing/card-player.png" 
                  alt="Card personalizado do jogador"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Story de Gol */}
              <div className="flex-1 h-[200px] sm:h-[250px] md:h-[300px] rounded-lg overflow-hidden shadow-sm">
                <video 
                  src="/landing/video-story-gol.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Top Right - Your work, in sync */}
          <div className="border-b border-[rgba(55,50,47,0.12)] p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-[#37322F] font-semibold leading-tight font-sans text-lg sm:text-xl">
                Rankings dinâmicos de artilharia e desempenho
              </h3>
              <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">
                Artilheiros, melhores jogadores, defesas mais sólidas e cartões. Todo mundo acompanha quem está no topo em tempo real e a competição fica muito mais acirrada e engajadora.
              </p>
            </div>
            <div className="w-full flex-1 flex items-center justify-center rounded-lg overflow-hidden">
              <img 
                src="/landing/ranking-dashboard.png" 
                alt="Dashboard de rankings e artilharia"
                className="w-full h-[200px] sm:h-[250px] md:h-[300px] object-contain"
              />
            </div>
          </div>
        </div>

        <DecorativeLinesExtended />
      </div>
    </div>
  )
}
