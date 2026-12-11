import { EmployeeCard } from '@/components/pishkar/employee-card'
import { SectionHeading } from '@/components/pishkar/section-heading'
import { employees } from '@/lib/pishkar-content'

export function EmployeesSection() {
  return (
    <section id="employees" aria-labelledby="employees-title" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          titleId="employees-title"
          eyebrow="کاتالوگ کارمندها"
          title="نقشی را استخدام کنید که امروز به آن نیاز دارید"
          description="هر کارمند یک کار مشخص، یک اتصال مشخص و نتیجه‌ای دارد که می‌توانید آن را بشمارید."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {employees.map((employee) => (
            <li key={employee.name} className="flex">
              <EmployeeCard employee={employee} />
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm leading-7 text-muted-foreground">
          اتصال مستقیم به ووکامرس، زرین‌پال، حسابفا و دیوار در مراحل بعدی اضافه می‌شود.
        </p>
      </div>
    </section>
  )
}
