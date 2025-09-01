import { Metadata } from "next"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { CareerIntro, OpenRoles } from "@/components/career-sections"

export const metadata: Metadata = {
  title: 'Careers - Join Our Team | Treez Enterprise',
  description: 'Join Treez Enterprise and work on cutting-edge software development, AI tools, and smart home automation solutions. Explore exciting career opportunities in technology.',
  keywords: 'careers treez enterprise, software development jobs, AI engineer jobs, mobile developer jobs, product manager jobs, UI UX designer jobs',
  openGraph: {
    title: 'Careers - Join Our Team | Treez Enterprise',
    description: 'Join Treez Enterprise and work on cutting-edge software development, AI tools, and smart home automation solutions.',
    url: 'https://treezenterprise.com/career',
    type: 'website',
  },
  alternates: {
    canonical: '/career',
  },
}

export default function CareerPage() {
  return (
    <main className="min-h-dvh bg-white">
      <SiteNavbar />
      <CareerIntro />
      <OpenRoles />
      <SiteFooter />
    </main>
  )
}

