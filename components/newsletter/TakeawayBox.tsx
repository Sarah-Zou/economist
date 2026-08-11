import { CheckCircle } from 'lucide-react'

interface TakeawayItem {
  text: string
}

interface TakeawayBoxProps {
  title?: string
  items: TakeawayItem[]
}

export default function TakeawayBox({ title = 'The short answer', items }: TakeawayBoxProps) {
  return (
    <aside className="my-12 border-y border-border py-7 sm:py-8">
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-ink">
        {title}
      </p>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-[17px] leading-[1.65] text-text">
            <CheckCircle className="mt-1 h-4 w-4 flex-shrink-0 text-brand-ink" />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
