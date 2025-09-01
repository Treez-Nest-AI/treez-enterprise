import { Metadata } from "next"
import { SiteNavbar } from "@/components/site-navbar"
import { SiteFooter } from "@/components/site-footer"
import { HeroEnterprise } from "@/components/hero-enterprise"
import { EnterpriseHighlights } from "@/components/enterprise-highlights"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { ClientOnly } from "@/components/client-only"
import { DynamicNavbar, DynamicFooter } from "@/components/dynamic-wrapper"

export const metadata: Metadata = {
  title: 'Treez Enterprise - Leading Software Development & Smart Home Solutions',
  description: 'Transform your business with cutting-edge AI tools, mobile applications, web platforms, and smart home automation solutions. Expert software development services.',
  keywords: 'software development, AI tools, mobile apps, web development, smart home automation, interior design, channel partner',
  openGraph: {
    title: 'Treez Enterprise - Leading Software Development & Smart Home Solutions',
    description: 'Transform your business with cutting-edge AI tools, mobile applications, web platforms, and smart home automation solutions.',
    url: 'https://treezenterprise.com',
    type: 'website',
  },
  alternates: {
    canonical: '/',
  },
}

export default function Page() {
  return (
    <main className="min-h-dvh bg-white">
      <DynamicNavbar />
      <HeroEnterprise />
      <EnterpriseHighlights />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="rounded-lg border p-4 sm:p-6 md:p-8">
          <div className="grid gap-4 md:items-center">
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-semibold">Why Treez?</h2>
              <p className="text-sm sm:text-base text-slate-600">
                We combine deep software expertise with smart home and design domain knowledge, delivering practical solutions
                that launch fast and scale gracefully.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-4 sm:mb-6">
          <p className="text-sm font-medium text-emerald-600">What we do</p>
          <h2 className="text-lg sm:text-xl font-semibold">Capabilities tailored to your business</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            From AI products and mobile apps to smart home automation and interior design solutions, we ship secure, scalable, and maintainable
            solutions.
          </p>
        </div>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {/* Software Focus */}
          <div className="rounded-lg border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold">Software Development</h3>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              Core engineering services covering ideation, architecture, development, and lifecycle support.
            </p>
            <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm sm:text-base">
              <li className="text-slate-700">
                AI Tools & Automation — data pipelines, agents, internal copilots, RAG, evaluation, governance
              </li>
              <li className="text-slate-700">
                Mobile Application Development — iOS/Android apps with offline-first UX and analytics
              </li>
              <li className="text-slate-700">
                Website & Web App Development — SEO-friendly, accessible, and high-performance experiences
              </li>
            </ul>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto" asChild>
                <a href="/services">Explore services</a>
              </Button>
              <Button variant="outline" className="w-full sm:w-auto" asChild>
                <a href="/contact">Talk to us</a>
              </Button>
            </div>
          </div>

          {/* Smart Home Solutions */}
          <div className="rounded-lg border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold">Real Estate Solutions</h3>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              Innovative solutions for modern homes and businesses, investing and leasing.
            </p>
            <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm sm:text-base">
              <li className="text-slate-700">
                Home Automation — smart lighting, security systems, and IoT device integration
              </li>
              <li className="text-slate-700">
                Interior Designing — modern, functional, and aesthetically pleasing spaces
              </li>
              <li className="text-slate-700">
                Channel Partner — strategic partnerships and distribution networks with builders and developers
              </li>
            </ul>
            <div className="mt-6">
              <Button className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto" asChild>
                <a href="/services">See how we help</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid gap-4 rounded-lg border p-4 sm:p-6 text-center grid-cols-1 sm:grid-cols-3">
          <div className="stats-counter hover-lift">
            <div className="text-xl sm:text-2xl font-semibold text-gradient">10+</div>
            <div className="text-sm sm:text-base text-slate-600">Products launched</div>
          </div>
          <div className="stats-counter hover-lift animate-stagger-1">
            <div className="text-xl sm:text-2xl font-semibold text-gradient">99.9%</div>
            <div className="text-sm sm:text-base text-slate-600">Uptime targets</div>
          </div>
          <div className="stats-counter hover-lift animate-stagger-2">
            <div className="text-xl sm:text-2xl font-semibold text-gradient">2 domains</div>
            <div className="text-sm sm:text-base text-slate-600">Software & Smart Home</div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-4 sm:mb-6">
          <p className="text-sm font-medium text-emerald-600">How we work</p>
          <h2 className="text-lg sm:text-xl font-semibold">A clear, outcome-focused process</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            We keep delivery predictable with short feedback loops and ownership at every stage.
          </p>
        </div>
        <ol className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          <li className="rounded-lg border p-3 sm:p-4">
            <div className="text-sm font-medium text-emerald-600">01 • Discover</div>
            <p className="mt-1 text-sm sm:text-base text-slate-700">Goals, constraints, success metrics, and risks.</p>
          </li>
          <li className="rounded-lg border p-3 sm:p-4">
            <div className="text-sm font-medium text-emerald-600">02 • Design</div>
            <p className="mt-1 text-sm sm:text-base text-slate-700">Architecture, milestones, and UX flows.</p>
          </li>
          <li className="rounded-lg border p-3 sm:p-4">
            <div className="text-sm font-medium text-emerald-600">03 • Build</div>
            <p className="mt-1 text-sm sm:text-base text-slate-700">Sprints with weekly demos and acceptance criteria.</p>
          </li>
          <li className="rounded-lg border p-3 sm:p-4">
            <div className="text-sm font-medium text-emerald-600">04 • Scale</div>
            <p className="mt-1 text-sm sm:text-base text-slate-700">Launch, analytics, iteration, and ops.</p>
          </li>
        </ol>
      </section>

      {/* Technology We Use */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-4 sm:mb-6">
          <p className="text-sm font-medium text-emerald-600">Technology</p>
          <h2 className="text-lg sm:text-xl font-semibold">Modern, reliable stack</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            We choose tools that balance performance, maintainability, and team velocity.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">TypeScript</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">Next.js</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">React Native</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">PostgreSQL</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">Prisma/Drizzle</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">Tailwind CSS</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">AI SDK / LLMs</span>
          <span className="inline-flex items-center rounded-full border px-2 sm:px-3 py-1 text-xs sm:text-sm">Cloud & CI/CD</span>
        </div>
      </section>

      {/* Our Projects */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-4 sm:mb-6">
          <p className="text-sm font-medium text-emerald-600">Our Projects</p>
          <h2 className="text-lg sm:text-xl font-semibold">Innovation in Action</h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Discover our cutting-edge solutions that are transforming industries.
          </p>
        </div>
        
        {/* TEadifiz.AI Project */}
        <div className="rounded-lg border p-4 sm:p-6 md:p-8 card-hover animate-scale-in">
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center animate-pulse-slow">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 text-gradient">TEadifiz.AI</h3>
              </div>
              <p className="text-sm sm:text-base text-slate-600">
                Revolutionary AI-powered advertising automation platform that intelligently manages and optimizes 
                campaigns across Meta and Google Ads platforms.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
                  <span className="text-sm sm:text-base text-slate-700">Automated campaign creation and optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
                  <span className="text-sm sm:text-base text-slate-700">Cross-platform Meta & Google Ads management</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
                  <span className="text-sm sm:text-base text-slate-700">AI-driven audience targeting and budget allocation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
                  <span className="text-sm sm:text-base text-slate-700">Real-time performance analytics and insights</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto btn-animate btn-bounce" asChild>
                  <a href="/contact">Learn More</a>
                </Button>
                <Button variant="outline" className="w-full sm:w-auto border-2 border-emerald-600 hover:border-emerald-700 btn-animate btn-bounce" asChild>
                  <a href="/contact">Request Demo</a>
                </Button>
              </div>
            </div>
            
            <div className="relative order-first md:order-last">
              <div className="rounded-lg border bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 hover-lift">
                <div className="aspect-video bg-white rounded-lg border-2 border-dashed border-emerald-300 flex items-center justify-center">
                  <div className="text-center">
                    <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-emerald-600 flex items-center justify-center animate-float">
                      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-emerald-700">TEadifiz.AI Dashboard</p>
                    <p className="text-xs text-emerald-600 mt-1">AI-Powered Ad Management</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-4 sm:mb-6">
          <p className="text-sm font-medium text-emerald-600">Featured work</p>
          <h2 className="text-lg sm:text-xl font-semibold">Recent outcomes</h2>
        </div>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <article className="rounded-lg border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold">AI Sales Assistant</h3>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              An internal AI copilot that summarizes conversations, drafts follow-ups, and updates CRM records.
            </p>
            <ul className="mt-4 list-disc pl-5 text-sm sm:text-base text-slate-700">
              <li>Cut manual updates by 40%</li>
              <li>Response quality up via guided prompts</li>
              <li>Deployed with role-based access and audit logs</li>
            </ul>
          </article>

          <article className="rounded-lg border p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold">Smart Home Automation System</h3>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              Complete home automation solution with IoT integration, mobile app control, and energy management.
            </p>
            <ul className="mt-4 list-disc pl-5 text-sm sm:text-base text-slate-700">
              <li>Seamless device integration and unified control</li>
              <li>Energy efficiency and cost savings</li>
              <li>Enhanced security and convenience</li>
            </ul>
          </article>
        </div>
      </section>

      {/* What Clients Say */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-6">
          <p className="text-sm font-medium text-emerald-600">What clients say</p>
          <h2 className="text-xl font-semibold">Proof through outcomes</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="rounded-lg border p-6">
            <blockquote className="text-slate-700">
              “Treez delivered a reliable platform on time. The team communicated clearly and solved problems fast.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-slate-600">Product Lead, SaaS company</figcaption>
          </figure>
          <figure className="rounded-lg border p-6">
            <blockquote className="text-slate-700">
              "The smart home automation system transformed our living experience with seamless control and energy savings."
            </blockquote>
            <figcaption className="mt-3 text-sm text-slate-600">Homeowner</figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-4 sm:mb-6">
          <p className="text-sm font-medium text-emerald-600">FAQ</p>
          <h2 className="text-lg sm:text-xl font-semibold">Common questions</h2>
        </div>
        <ClientOnly key="faq-accordion">
          <Accordion type="single" collapsible className="rounded-lg border p-2">
            <AccordionItem value="process">
              <AccordionTrigger className="text-sm sm:text-base">What is your engagement process?</AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-slate-700">
                We start with discovery and planning, align on milestones, then iterate in weekly sprints with demos and
                clear acceptance criteria.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="stack">
              <AccordionTrigger className="text-sm sm:text-base">What tech stack do you use?</AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-slate-700">
                Modern web and mobile stacks with a focus on performance and maintainability. We choose tools appropriate
                to your constraints and goals.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="timeline">
              <AccordionTrigger className="text-sm sm:text-base">How long does a typical project take?</AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-slate-700">
                Smaller projects can ship within weeks; multi-scope builds may take a few months depending on complexity
                and integrations.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ClientOnly>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="flex flex-col items-start gap-4 rounded-lg border p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Build with Treez Enterprise</h2>
            <p className="mt-1 text-slate-600">
              Let's design, ship, and scale the next version of your product or smart home solution.
            </p>
          </div>
          <div className="flex gap-3">
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <a href="/contact">Start a conversation</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/services">View services</a>
            </Button>
          </div>
        </div>
      </section>

      <DynamicFooter />
    </main>
  )
}
