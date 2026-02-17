import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { SignOutButton } from '@clerk/nextjs'
import Link from 'next/link'

export default async function DashboardPage() {
  const user = await currentUser()

  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen bg-[#F7F5F3] p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header com botão de logout */}
        <div className="mb-8 flex justify-between items-start">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-[#37322F] mb-2">
              Bem-vindo, {user.firstName || user.emailAddresses[0].emailAddress}! ⚽
            </h1>
            <p className="text-[#605A57] text-lg">
              Esta é sua central de gerenciamento do Flick Videos
            </p>
          </div>
          <div className="flex gap-3 ml-4">
            <Link href="/">
              <button className="px-4 py-2 bg-white border border-[rgba(55,50,47,0.12)] text-[#37322F] rounded-lg hover:bg-[#f9f8f7] transition-colors font-medium shadow-sm">
                ← Voltar
              </button>
            </Link>
            <SignOutButton>
              <button className="px-4 py-2 bg-[#37322F] text-white rounded-lg hover:bg-[#49423D] transition-colors font-medium shadow-md">
                Sair
              </button>
            </SignOutButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card Meu Time */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-[rgba(55,50,47,0.12)] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#37322F] rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl">⚽</span>
              </div>
              <h2 className="text-xl font-semibold text-[#37322F]">Meu Time</h2>
            </div>
            <p className="text-[#605A57] mb-4">
              Configure seu time, adicione jogadores e comece a gerenciar estatísticas.
            </p>
            <button className="w-full px-4 py-2 bg-[#37322F] text-white rounded-lg hover:bg-[#49423D] transition-colors font-medium">
              Configurar Time
            </button>
          </div>

          {/* Card Jogadores */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-[rgba(55,50,47,0.12)] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl">👥</span>
              </div>
              <h2 className="text-xl font-semibold text-[#37322F]">Jogadores</h2>
            </div>
            <p className="text-[#605A57] mb-4">
              Cadastre até {user.publicMetadata.isPremium ? '20' : '10'} jogadores e acompanhe o desempenho de cada um.
            </p>
            <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
              Gerenciar Jogadores
            </button>
          </div>

          {/* Card Rankings */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-[rgba(55,50,47,0.12)] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl">🏆</span>
              </div>
              <h2 className="text-xl font-semibold text-[#37322F]">Rankings</h2>
            </div>
            <p className="text-[#605A57] mb-4">
              Veja os artilheiros, assistências, cartões e muito mais em tempo real.
            </p>
            <button className="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
              Ver Rankings
            </button>
          </div>

          {/* Card Estatísticas */}
          <div className="bg-white rounded-lg shadow-md p-6 border border-[rgba(55,50,47,0.12)] hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl">📊</span>
              </div>
              <h2 className="text-xl font-semibold text-[#37322F]">Estatísticas</h2>
            </div>
            <p className="text-[#605A57] mb-4">
              Registre partidas e acompanhe todas as estatísticas do seu time.
            </p>
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Adicionar Partida
            </button>
          </div>

          {/* Card Premium (condicional) */}
          {!user.publicMetadata.isPremium && (
            <div className="bg-gradient-to-br from-[#37322F] to-[#49423D] rounded-lg shadow-md p-6 border border-[rgba(55,50,47,0.12)] hover:shadow-lg transition-shadow text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
                <h2 className="text-xl font-semibold">Upgrade Premium</h2>
              </div>
              <p className="mb-4 text-white/90">
                Desbloqueie cards de jogadores, stories de gol, highlights e muito mais por apenas R$ 14,99/mês.
              </p>
              <button className="w-full px-4 py-2 bg-white text-[#37322F] rounded-lg hover:bg-gray-100 transition-colors font-medium">
                Assinar Premium
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}