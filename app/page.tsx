import { ControlSection } from '@/components/pishkar/control-section'
import { EmployeesSection } from '@/components/pishkar/employees-section'
import { FaqSection } from '@/components/pishkar/faq-section'
import { FinalCtaSection } from '@/components/pishkar/final-cta-section'
import { HeroSection } from '@/components/pishkar/hero-section'
import { HowItWorksSection } from '@/components/pishkar/how-it-works-section'
import { PricingSection } from '@/components/pishkar/pricing-section'
import { SiteFooter } from '@/components/pishkar/site-footer'
import { SiteHeader } from '@/components/pishkar/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <EmployeesSection />
        <ControlSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
