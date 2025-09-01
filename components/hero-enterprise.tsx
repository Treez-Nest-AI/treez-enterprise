import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroEnterprise() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 md:py-20">
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 md:items-center lg:gap-12">
        <div className="space-y-4 sm:space-y-6">
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-700 animate-fade-in-up">Treez Enterprise</p>
          <h1 className="text-balance text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl lg:text-5xl hero-text-reveal">
            Building the Future with AI Tools and Real Estate Solutions
          </h1>
          <p className="text-pretty text-sm sm:text-base text-slate-600 animate-fade-in-up animate-stagger-1">
            We specialize in AI tools, mobile applications, and web platforms that accelerate business growth—while
            delivering innovative home automation, interior design, and channel partner solutions.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 animate-fade-in-up animate-stagger-2">
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto btn-animate btn-bounce">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto border-2 border-emerald-600 hover:border-emerald-700 btn-animate btn-bounce">
              <Link href="/contact">Get in Touch</Link>
            </Button>
            
          </div>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600 animate-fade-in-up animate-stagger-3">
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              AI Tools Development
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              Mobile Applications
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              Websites & Platforms
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
              Smart Home Solutions
            </li>
          </ul>
        </div>

        <div className="relative order-last md:order-last">
          <div className="grid gap-4 md:gap-6">
            <img
              src="/developer-coding-ai-applications.png"
              alt="Developer coding AI-enabled applications"
              className="h-48 w-full rounded-lg border object-cover sm:h-56 md:h-72 lg:h-80 hero-image-reveal hover-lift"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
