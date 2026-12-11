import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/pishkar/section-heading'
import { faqItems } from '@/lib/pishkar-content'

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-border">
      <div className="mx-auto max-w-3xl px-5 py-20">
        <SectionHeading
          titleId="faq-title"
          eyebrow="پرسش‌ها"
          title="پرسش‌های متداول"
          description="اگر پاسخ سؤالتان اینجا نیست، از طریق گفتگو با پیشکار در بله بپرسید."
        />

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqItems.map((item, index) => (
            <details key={item.question} open={index === 0} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 leading-8 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
