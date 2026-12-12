import FAQList from '@/components/FAQList'
import { buildCredit, growthBuild, pricingBuild } from '@/lib/consultingOffers'

export const faqs = [
  {
    q: 'Should I start with the Diagnostic or the Build?',
    a: `Start with the paid Diagnostic if you need to decide what to charge for or where margins are at risk. ${buildCredit}`,
  },
  {
    q: 'How do I start?',
    a: 'Request a free one-page pricing note or book a call to discuss the scope of your Build.',
  },
  {
    q: 'We have almost no data. Will this still work?',
    a: 'Yes. Part of the Build is installing the right minimal metric system so you can make decisions immediately — before you have perfect data.',
  },
  {
    q: `Do I need the ${pricingBuild.name} before this one?`,
    a: `No. You can book either Build independently. Start with the ${growthBuild.name} if you need to model costs and revenue before setting prices.`,
  },
  {
    q: 'How long does the Build take?',
    a: `The Build takes ${growthBuild.duration}. We agree on scope before work begins.`,
  },
]

export default function FAQSection() {
  return <FAQList items={faqs} />
}
