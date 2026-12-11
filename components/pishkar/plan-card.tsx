import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Plan } from '@/lib/pishkar-content'

interface PlanCardProps {
  plan: Plan
}

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-2xl border bg-background p-6',
        plan.highlighted ? 'border-primary ring-2 ring-primary' : 'border-border',
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold">{plan.name}</h3>
        {plan.badge && (
          <span className="rounded-md bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
            {plan.badge}
          </span>
        )}
      </div>

      <p className="mt-6 flex flex-wrap items-baseline gap-2">
        <span className="text-4xl font-bold">{plan.price}</span>
        {plan.unit && <span className="text-sm text-muted-foreground">{plan.unit}</span>}
      </p>
      <p className="mt-2 text-sm font-medium text-muted-foreground">{plan.tasks}</p>

      <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 shrink-0 text-primary" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  )
}
