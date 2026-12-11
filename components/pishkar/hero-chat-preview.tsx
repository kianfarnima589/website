import { Check, Forward, Pencil, ShieldCheck, X } from 'lucide-react'
import Image from 'next/image'

const actions = [
  { label: 'تأیید و ارسال', icon: Check, isPrimary: true },
  { label: 'ویرایش', icon: Pencil, isPrimary: false },
  { label: 'رد', icon: X, isPrimary: false },
]

export function HeroChatPreview() {
  return (
    <section
      aria-label="نمونه گفتگو با منشی پیام"
      className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-xl"
    >
      <header className="flex items-center gap-3 border-b border-border pb-4">
        <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-secondary">
          <Image
            src="/iranian-characters/character-01.webp"
            alt=""
            fill
            sizes="44px"
            className="object-contain p-1 mix-blend-multiply"
          />
        </span>
        <div>
          <p className="font-semibold">منشی پیام</p>
          <p className="text-sm text-muted-foreground">کارمند پیشکار در بله · نمونه</p>
        </div>
      </header>

      <div className="mt-5 space-y-4 text-sm leading-7">
        <div className="max-w-[85%]">
          <p className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Forward aria-hidden="true" className="size-3.5" />
            فوروارد شده از مشتری
          </p>
          <p className="rounded-2xl bg-secondary px-4 py-3 text-secondary-foreground">
            سلام، این کفش در سایز ۴۰ موجود است؟ ارسال به شیراز چقدر می‌شود؟
          </p>
        </div>

        <div className="ms-auto max-w-[90%] rounded-2xl border border-dashed border-primary bg-primary/5 px-4 py-3">
          <p className="mb-1 text-xs font-semibold text-primary">پیش‌نویس پاسخ · منبع: کاتالوگ تأییدشده</p>
          <p>سلام! سایز ۴۰ موجود است. ارسال به شیراز ۴۵ هزار تومان و دو تا سه روز کاری است. ثبت سفارش می‌کنید؟</p>
        </div>

        <ul className="flex flex-wrap gap-2 pt-1" aria-label="اقدامات روی پیش‌نویس">
          {actions.map((action) => (
            <li
              key={action.label}
              className={
                action.isPrimary
                  ? 'inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground'
                  : 'inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground'
              }
            >
              <action.icon aria-hidden="true" className="size-4" />
              {action.label}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-primary" />
        این پیش‌نویس تا تأیید شما برای مشتری ارسال نمی‌شود.
      </p>
    </section>
  )
}
