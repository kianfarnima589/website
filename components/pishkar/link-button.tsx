import type { ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const linkButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        outline: 'border border-border bg-card text-foreground hover:bg-secondary',
        inverse: 'bg-card text-foreground hover:bg-secondary',
      },
      size: {
        default: 'h-10 px-4 text-sm',
        large: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

interface LinkButtonProps extends VariantProps<typeof linkButtonVariants> {
  href: string
  children: ReactNode
  className?: string
}

export function LinkButton({ href, children, variant, size, className }: LinkButtonProps) {
  return (
    <a href={href} className={cn(linkButtonVariants({ variant, size }), className)}>
      {children}
    </a>
  )
}
