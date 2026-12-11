interface SectionHeadingProps {
  titleId: string
  eyebrow: string
  title: string
  description: string
}

export function SectionHeading({ titleId, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 id={titleId} className="mt-3 text-balance text-3xl font-bold leading-snug md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-pretty leading-8 text-muted-foreground">{description}</p>
    </div>
  )
}
