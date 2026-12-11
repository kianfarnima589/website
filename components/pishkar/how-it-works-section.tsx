import { SectionHeading } from '@/components/pishkar/section-heading'
import { howItWorksSteps } from '@/lib/pishkar-content'

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          titleId="how-it-works-title"
          eyebrow="نحوه کار"
          title="از استخدام تا اولین پاسخ، سه گام"
          description="پیشکار را مثل یک کارمند واقعی به کار بگیرید: نقش را انتخاب کنید، کار را فوروارد کنید و نتیجه را تأیید کنید."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {howItWorksSteps.map((step) => (
            <li key={step.title} className="flex flex-col rounded-2xl border border-border bg-background p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon aria-hidden="true" className="size-5" />
                </span>
                <span className="text-sm font-semibold text-muted-foreground">{step.label}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 leading-8 text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
