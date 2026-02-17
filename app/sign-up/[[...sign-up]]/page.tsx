import { Logo } from '@/components/ui/Logo'
import { SignUp } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F5F3] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <SignUp 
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

        <p className="text-center text-sm text-gray-500">
          Ao criar conta, você concorda com nossos{' '}
          <Link href="/terms" className="text-[#37322F] hover:underline font-medium">
            Termos de Uso
          </Link>{' '}
          e{' '}
          <Link href="/privacy" className="text-[#37322F] hover:underline font-medium">
            Política de Privacidade
          </Link>
        </p>
      </div>
    </div>
  )
}
