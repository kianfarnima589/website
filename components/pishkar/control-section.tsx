import { autonomyLevels, controlPrinciples } from '@/lib/pishkar-content'

export function ControlSection() {
  return (
    <section id="control" aria-labelledby="control-title" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 md:grid-cols-2 md:items-start">
        <div>
          <p className="text-sm font-semibold text-accent">کنترل و امنیت</p>
          <h2 id="control-title" className="mt-3 text-balance text-3xl font-bold leading-snug md:text-4xl">
            هیچ پیامی بدون اجازه شما نمی‌رود
          </h2>
          <p className="mt-4 text-pretty leading-8 text-background/75">
            هر کارمند را با سه سطح خودکاری کنترل می‌کنید. هیچ کارمندی قیمت یا سیاستی را از خودش نمی‌سازد.
          </p>

          <ul className="mt-10 space-y-6">
            {controlPrinciples.map((principle) => (
              <li key={principle.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background/10 text-accent">
                  <principle.icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{principle.title}</h3>
                  <p className="mt-1 leading-7 text-background/75">{principle.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-background/15 p-6 md:p-8">
          <h3 className="text-lg font-bold">سه سطح خودکاری برای هر کارمند</h3>
          <ol className="mt-6 space-y-4">
            {autonomyLevels.map((level) => (
              <li key={level.title} className="rounded-xl bg-background/5 p-5">
                <p className="text-sm font-semibold text-accent">{level.label}</p>
                <p className="mt-1 font-semibold">{level.title}</p>
                <p className="mt-1 leading-7 text-background/75">{level.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
