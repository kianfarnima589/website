import { PlanCard } from '@/components/pishkar/plan-card'
import { SectionHeading } from '@/components/pishkar/section-heading'
import { extraTaskRates, plans } from '@/lib/pishkar-content'

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          titleId="pricing-title"
          eyebrow="قیمت‌ها"
          title="قیمتی که با تعداد کار شما رشد می‌کند"
          description="قیمت ماهانه به تومان است. هر طرح تعداد مشخصی کار در ماه دارد و فقط کارهای موفق حساب می‌شوند."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <li key={plan.name} className="flex">
              <PlanCard plan={plan} />
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-6">
            <h3 className="font-semibold">کار اضافه، به ازای هر کار موفق</h3>
            <ul className="mt-4 divide-y divide-border text-sm">
              {extraTaskRates.map((rate) => (
                <li key={rate.label} className="flex items-center justify-between gap-4 py-3">
                  <span>
                    <span className="font-medium">{rate.label}</span>
                    <span className="text-muted-foreground"> · {rate.detail}</span>
                  </span>
                  <span className="shrink-0 font-semibold">{rate.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-background p-6">
            <h3 className="font-semibold">پیش‌پرداخت و تعدیل قیمت</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              پیش‌پرداخت سه‌ماهه با ۱۵٪ تخفیف است. قیمت‌ها هر سه ماه بر اساس نرخ ارز و تورم بازنگری می‌شوند، چون
              هزینه مدل‌های هوش مصنوعی دلاری است.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
