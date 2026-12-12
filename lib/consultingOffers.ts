// Work With Me, the homepage and each service's structured data share these terms.
const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function offer(name: string, href: string, price: number, duration: string) {
  return {
    name,
    href,
    price,
    fee: dollars.format(price),
    duration,
    durationLabel: duration.charAt(0).toUpperCase() + duration.slice(1),
  }
}

export const diagnostic = offer(
  'Commercial Architecture Diagnostic',
  '/consulting#commercial-architecture-diagnostic',
  9500,
  'two weeks'
)

export const pricingBuild = offer(
  'Pricing & Monetization Build',
  '/consulting/services/pricing-monetization-sprint',
  22000,
  'three to four weeks'
)

export const growthBuild = offer(
  'Growth Economics Build',
  '/consulting/services/metrics-experimentation-sprint',
  18000,
  'three weeks'
)

export const advisory = {
  ...offer('Ongoing advisory', '/consulting/services/on-call-economist-retainer', 9000, 'monthly'),
  minimum: 'three-month minimum',
  capacity: 'Two client seats at a time.',
}

const creditPercent = 50
const creditAmount = dollars.format((diagnostic.price * creditPercent) / 100)
export const buildCredit = `Book a Build within 30 days and I’ll credit ${creditAmount} (${creditPercent}% of the diagnostic fee) toward it.`
