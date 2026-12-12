import FAQList from '@/components/FAQList'
import { buildCredit } from '@/lib/consultingOffers'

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
    q: 'Will this work if we are pre-revenue?',
    a: 'Yes. In many cases this is the right time to design a first pricing structure before habits, discounting, and exceptions harden.',
  },
  {
    q: 'What do you need from us to start?',
    a: 'Usually a short intake, product context, current pricing if you have it, and focused founder input on goals, customers, and constraints.',
  },
  {
    q: 'Can you help after the Build?',
    a: 'Yes. Some founders stop after the Build and execute internally. Others continue into additional support for rollout, testing, or ongoing advisory.',
  },
]

export default function FAQSection() {
  return (
    <div className="scroll-mt-24">
      <FAQList items={faqs} />
    </div>
  )
}
