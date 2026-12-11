import { Bot } from 'lucide-react'
import { navItems } from '@/lib/pishkar-content'

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-lg font-bold">
            <Bot aria-hidden="true" className="size-5 text-primary" />
            پیشکار
          </p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
            کارمندان هوشمند در ربات بله برای کسب‌وکار آنلاین. کار حساس همیشه با تأیید شما انجام می‌شود.
          </p>
        </div>

        <nav aria-label="پیوندهای پایین صفحه" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted-foreground">
          © ۱۴۰۵ پیشکار. همه حقوق محفوظ است.
        </p>
      </div>
    </footer>
  )
}
