import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F5F3] px-4">
      <div className="w-full max-w-md">
        <SignIn 
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'bg-white shadow-lg rounded-lg',
              formButtonPrimary: 'bg-[#37322F] hover:bg-[#49423D]',
            },
          }}
        />
      </div>
    </div>
  )
}
