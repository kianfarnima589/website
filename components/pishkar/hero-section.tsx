import { HeroChatPreview } from '@/components/pishkar/hero-chat-preview'
import { LinkButton } from '@/components/pishkar/link-button'

export function HeroSection() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
        <div className="text-center md:text-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
            کارمند هوشمند برای کسب‌وکار آنلاین در ربات بله
          </p>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.5] md:text-6xl">
            کارمندان هوشمند در بله، برای کسب‌وکار آنلاین شما
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-8 text-muted-foreground md:mx-0">
            پیشکار کارمندانی مثل منشی پیام، حسابدار پیامکی، پیگیر سفارش و گزارشگر شبانه را برای کسب‌وکارتان استخدام
            می‌کند. با فوروارد پیام‌ها آن‌ها را وصل کنید و کارهای حساس را با یک دکمه تأیید کنید.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <LinkButton href="#employees" size="large">
              استخدام اولین کارمند
            </LinkButton>
            <LinkButton href="#pricing" variant="outline" size="large">
              دیدن قیمت‌ها
            </LinkButton>
          </div>
          <p className="mt-6 text-sm leading-7 text-muted-foreground">
            هیچ پاسخی بدون تأیید شما به مشتری نمی‌رسد، مگر اینکه خودتان ارسال خودکار را برای آن کارمند فعال کرده باشید.
          </p>
        </div>

        <HeroChatPreview />
      </div>
    </section>
  )
}
