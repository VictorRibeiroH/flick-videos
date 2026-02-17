import { SignIn } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F5F3] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <SignIn 
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'bg-white shadow-xl rounded-2xl border border-gray-100',
              headerTitle: 'text-2xl font-bold text-[#37322F]',
              headerSubtitle: 'text-gray-600',
              socialButtonsBlockButton: 'border-2 border-gray-200 hover:border-[#37322F] hover:bg-gray-50 transition-all',
              socialButtonsBlockButtonText: 'font-medium text-gray-700',
              formButtonPrimary: 'bg-[#37322F] hover:bg-[#49423D] transition-all text-white font-semibold py-3',
              formFieldInput: 'border-2 border-gray-200 focus:border-[#37322F] rounded-lg',
              footerActionLink: 'text-[#37322F] hover:text-[#49423D] font-medium',
              dividerLine: 'bg-gray-200',
              dividerText: 'text-gray-500',
              logoBox: 'hidden',
            },
          }}
        />

        <div className="text-center">
          <Link href="/" className="text-sm text-gray-600 hover:text-[#37322F] transition-colors">
            ← Voltar para a página inicial
          </Link>
        </div>
      </div>
    </div>
  )
}
