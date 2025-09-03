import { Metadata } from "next"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { ServicesIntro, ServicesGrids } from "@/components/services-sections"

export const metadata: Metadata = {
  title: 'Our Services - Software Development & Real Estate Services | Treez Enterprise',
  description: 'Comprehensive software development services including AI tools, mobile apps, web platforms, and smart home automation solutions. Transform your business with our expertise.',
  keywords: 'software development services, AI development, mobile app development, web development, smart home automation, interior design services, channel partner solutions',
  openGraph: {
    title: 'Our Services - Software Development & Real Estate Services | Treez Enterprise',
    description: 'Comprehensive software development services including AI tools, mobile apps, web platforms, and smart home automation solutions.',
    url: 'https://treezenterprise.com/services',
    type: 'website',
  },
  alternates: {
    canonical: '/services',
  },
}

export default function ServicesPage() {
  return (
    <main className="min-h-dvh bg-white">
      <SiteNavbar />
      <ServicesIntro />
      <ServicesGrids />
      <SiteFooter />
    </main>
  )
}
