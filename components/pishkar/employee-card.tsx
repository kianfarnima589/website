import Image from 'next/image'
import { cn } from '@/lib/utils'
import { employeePhaseLabels, type Employee } from '@/lib/pishkar-content'

interface EmployeeCardProps {
  employee: Employee
}

export function EmployeeCard({ employee }: EmployeeCardProps) {
  const isAvailableNow = employee.phase === 1

  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-4">
        <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
          <Image
            src={employee.avatar}
            alt=""
            fill
            sizes="64px"
            className="object-contain p-1.5 mix-blend-multiply"
          />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold">{employee.name}</h3>
          <span
            className={cn(
              'mt-1 inline-flex rounded-md px-2 py-0.5 text-xs font-semibold',
              isAvailableNow ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground',
            )}
          >
            {employeePhaseLabels[employee.phase]}
          </span>
        </div>
      </div>

      <p className="mt-5 leading-7 text-muted-foreground">{employee.task}</p>

      <dl className="mt-auto space-y-3 border-t border-border pt-5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">اتصال</dt>
          <dd className="text-end font-medium">{employee.connection}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">نتیجه</dt>
          <dd className="text-end font-medium">{employee.result}</dd>
        </div>
      </dl>
    </article>
  )
}
