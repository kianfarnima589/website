import { LinkButton } from '@/components/pishkar/link-button'

export function FinalCtaSection() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-20 text-center">
        <h2 id="final-cta-title" className="text-balance text-3xl font-bold leading-snug md:text-4xl">
          اولین کارمندتان را امروز استخدام کنید
        </h2>
        <p className="max-w-2xl text-pretty leading-8 text-primary-foreground/85">
          کاتالوگ محصولاتتان را برای پیشکار بفرستید. اولین پیش‌نویس پاسخ به یک پیام واقعی مشتری را در همان گفتگو
          می‌بینید.
        </p>
        <LinkButton href="#pricing" variant="inverse" size="large">
          شروع رایگان
        </LinkButton>
      </div>
    </section>
  )
}
