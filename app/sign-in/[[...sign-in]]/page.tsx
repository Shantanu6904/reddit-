import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <SignIn 
        appearance={{
          elements: {
            rootBox: 'w-full max-w-md',
            card: 'bg-card border border-border shadow-lg',
            headerTitle: 'text-foreground font-devanagari',
            headerSubtitle: 'text-muted-foreground font-devanagari',
            formButtonPrimary: 'bg-primary hover:bg-primary/90 font-devanagari',
            socialButtonsBlockButton: 'bg-muted hover:bg-muted/80 font-devanagari',
            formFieldInput: 'bg-muted text-foreground border-border font-devanagari',
            footerActionLink: 'text-primary hover:text-primary/80 font-devanagari',
            dividerLine: 'bg-border',
            dividerText: 'text-muted-foreground font-devanagari',
          },
        }}
      />
    </div>
  )
}
