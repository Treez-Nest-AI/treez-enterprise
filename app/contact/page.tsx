import { Metadata } from "next"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { ContactSection } from "@/components/contact-section"

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch | Treez Enterprise',
  description: 'Ready to transform your business? Contact Treez Enterprise for expert software development, AI solutions, and smart home automation services. Let\'s discuss your project.',
  keywords: 'contact treez enterprise, software development contact, AI solutions contact, smart home automation contact, business consultation',
  openGraph: {
    title: 'Contact Us - Get in Touch | Treez Enterprise',
    description: 'Ready to transform your business? Contact Treez Enterprise for expert software development, AI solutions, and smart home automation services.',
    url: 'https://treezenterprise.com/contact',
    type: 'website',
  },
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-dvh bg-white">
      <SiteNavbar />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
