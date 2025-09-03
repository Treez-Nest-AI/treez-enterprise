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
            <h3 className="text-base sm:text-lg font-semibold">Real Estate Services</h3>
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

      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        </div>

        <div className="grid gap-6 rounded-2xl border border-slate-200/50 p-6 sm:p-8 text-center grid-cols-1 sm:grid-cols-3 bg-white/80 backdrop-blur-sm shadow-xl">
          <div className="group stats-counter hover-lift animate-fade-in-up">
            <div className="relative">
              <div className="h-16 w-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-gradient animate-gradient-x">10+</div>
              <div className="text-sm sm:text-base text-slate-600 mt-2">Products Launched</div>
            </div>
          </div>
          
          <div className="group stats-counter hover-lift animate-fade-in-up animation-delay-200">
            <div className="relative">
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-gradient animate-gradient-x">99.9%</div>
              <div className="text-sm sm:text-base text-slate-600 mt-2">Uptime Targets</div>
            </div>
          </div>
          
          <div className="group stats-counter hover-lift animate-fade-in-up animation-delay-400">
            <div className="relative">
              <div className="h-16 w-16 mx-auto mb-4 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-gradient animate-gradient-x">2</div>
              <div className="text-sm sm:text-base text-slate-600 mt-2">Core Domains</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4 animate-fade-in-up">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            How We Work
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 animate-fade-in-up animation-delay-200">A Clear, Outcome-Focused Process</h2>
          <p className="text-slate-600 max-w-2xl animate-fade-in-up animation-delay-400">
            We keep delivery predictable with short feedback loops and ownership at every stage.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {[
            {
              step: "01",
              title: "Discover",
              description: "Goals, constraints, success metrics, and risks.",
              icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              ),
              color: "from-emerald-500 to-teal-500",
              shape: "rounded-2xl",
              delay: "0ms"
            },
            {
              step: "02",
              title: "Design",
              description: "Architecture, milestones, and UX flows.",
              icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              ),
              color: "from-blue-500 to-cyan-500",
              shape: "rounded-full",
              delay: "200ms"
            },
            {
              step: "03",
              title: "Build",
              description: "Sprints with weekly demos and acceptance criteria.",
              icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              ),
              color: "from-purple-500 to-pink-500",
              shape: "rounded-lg",
              delay: "400ms"
            },
            {
              step: "04",
              title: "Scale",
              description: "Launch, analytics, iteration, and ops.",
              icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              ),
              color: "from-orange-500 to-red-500",
              shape: "rounded-3xl",
              delay: "600ms"
            }
          ].map((process, index) => (
            <div
              key={process.step}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/50 p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: process.delay }}
            >
              {/* Step Number */}
              <div className="absolute -top-3 -left-3 h-8 w-8 rounded-lg bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center shadow-sm border border-slate-300">
                <span className="text-slate-700 font-semibold text-xs">{process.step}</span>
              </div>

              {/* Icon */}
              <div className={`h-16 w-16 mx-auto mb-4 ${process.shape} bg-gradient-to-r ${process.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <div className="text-white">
                  {process.icon}
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {process.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {process.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${process.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology We Use */}
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4 animate-fade-in-up">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Technology Stack
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 animate-fade-in-up animation-delay-200">Modern, Reliable Stack</h2>
          <p className="text-slate-600 max-w-2xl animate-fade-in-up animation-delay-400">
            We choose tools that balance performance, maintainability, and team velocity.
          </p>
        </div>

        {/* Tech Stack Carousel */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-x">
            {/* First Row */}
            <div className="flex space-x-4 mb-4 min-w-max">
              {[
                { name: "TypeScript", icon: "TS", color: "from-blue-500 to-blue-600", shape: "rounded-2xl" },
                { name: "Next.js", icon: "N", color: "from-gray-800 to-gray-900", shape: "rounded-full" },
                { name: "React Native", icon: "RN", color: "from-cyan-500 to-blue-500", shape: "rounded-lg" },
                { name: "PostgreSQL", icon: "PG", color: "from-blue-600 to-indigo-600", shape: "rounded-3xl" },
                { name: "Prisma", icon: "P", color: "from-indigo-500 to-purple-500", shape: "rounded-xl" },
                { name: "Tailwind CSS", icon: "T", color: "from-teal-500 to-cyan-500", shape: "rounded-2xl" },
                { name: "AI SDK", icon: "AI", color: "from-purple-500 to-pink-500", shape: "rounded-full" },
                { name: "Cloud & CI/CD", icon: "☁", color: "from-orange-500 to-red-500", shape: "rounded-lg" },
                { name: "Java", icon: "J", color: "from-red-500 to-orange-500", shape: "rounded-xl" },
                { name: "Python", icon: "PY", color: "from-yellow-500 to-orange-500", shape: "rounded-2xl" },
                { name: "SQL", icon: "SQL", color: "from-green-500 to-emerald-500", shape: "rounded-lg" },
                { name: ".NET", icon: ".NET", color: "from-purple-600 to-indigo-600", shape: "rounded-3xl" },
              ].map((tech, index) => (
                <div
                  key={`row1-${tech.name}`}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-xl p-3 border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex-shrink-0 w-24"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className={`h-10 w-10 ${tech.shape} bg-gradient-to-r ${tech.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <span className="text-white font-bold text-sm">{tech.icon}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                      {tech.name}
                    </span>
                  </div>
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}
            </div>
            
            {/* Second Row */}
            <div className="flex space-x-4 min-w-max">
              {[
                { name: "AI & ML", icon: "ML", color: "from-pink-500 to-rose-500", shape: "rounded-2xl" },
                { name: "LLM", icon: "LLM", color: "from-indigo-500 to-purple-500", shape: "rounded-full" },
                { name: "AWS", icon: "AWS", color: "from-orange-500 to-yellow-500", shape: "rounded-lg" },
                { name: "Azure", icon: "AZ", color: "from-blue-500 to-cyan-500", shape: "rounded-xl" },
                { name: "Generative AI", icon: "GAI", color: "from-purple-500 to-pink-500", shape: "rounded-3xl" },
                { name: "Docker", icon: "🐳", color: "from-blue-600 to-indigo-600", shape: "rounded-2xl" },
                { name: "Kubernetes", icon: "K8s", color: "from-blue-500 to-cyan-500", shape: "rounded-lg" },
                { name: "GraphQL", icon: "GQL", color: "from-pink-500 to-purple-500", shape: "rounded-xl" },
                { name: "Redis", icon: "R", color: "from-red-500 to-pink-500", shape: "rounded-2xl" },
                { name: "MongoDB", icon: "M", color: "from-green-500 to-emerald-500", shape: "rounded-full" },
                { name: "Node.js", icon: "N", color: "from-green-600 to-emerald-600", shape: "rounded-lg" },
                { name: "Vue.js", icon: "V", color: "from-emerald-500 to-teal-500", shape: "rounded-2xl" },
              ].map((tech, index) => (
                <div
                  key={`row2-${tech.name}`}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-xl p-3 border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex-shrink-0 w-24"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <div className={`h-10 w-10 ${tech.shape} bg-gradient-to-r ${tech.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <span className="text-white font-bold text-sm">{tech.icon}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                      {tech.name}
                    </span>
                  </div>
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Tech Info */}
        <div className="mt-12 text-center animate-fade-in-up animation-delay-800">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200">
            <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-slate-700">
              Continuously evolving with the latest technologies
            </span>
          </div>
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
      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '3s'}}></div>
        </div>

        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4 animate-fade-in-up">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Client Testimonials
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 animate-fade-in-up animation-delay-200">Proof Through Outcomes</h2>
          <p className="text-slate-600 max-w-2xl animate-fade-in-up animation-delay-400">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <figure className="group relative bg-white/80 backdrop-blur-sm rounded-xl border p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-600">
            <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <svg className="h-8 w-8 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">JS</span>
                </div>
              </div>
              <div className="flex-1">
                <blockquote className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                  "Treez delivered a reliable platform on time. The team communicated clearly and solved problems fast. 
                  Their AI integration capabilities exceeded our expectations."
                </blockquote>
                <figcaption className="flex items-center gap-2">
                  <div>
                    <div className="font-semibold text-slate-900">Sanjay Hegde</div>
                    <div className="text-sm text-slate-600">Product Lead, SaaS Company</div>
                  </div>
                  <div className="flex text-yellow-400 ml-auto">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </figcaption>
              </div>
            </div>
          </figure>

          <figure className="group relative bg-white/80 backdrop-blur-sm rounded-xl border p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up animation-delay-800">
            <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <svg className="h-8 w-8 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
              </svg>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">MJ</span>
                </div>
              </div>
              <div className="flex-1">
                <blockquote className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                  "The smart home automation system transformed our living experience with seamless control and energy savings. 
                  The interior design consultation was spot-on and exceeded our expectations."
                </blockquote>
                <figcaption className="flex items-center gap-2">
                  <div>
                    <div className="font-semibold text-slate-900">Pradeep Chander</div>
                    <div className="text-sm text-slate-600">Homeowner & Business Owner</div>
                  </div>
                  <div className="flex text-yellow-400 ml-auto">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </figcaption>
              </div>
            </div>
          </figure>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center animate-fade-in-up animation-delay-1000">
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200">
            <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-slate-700">
              Trusted by 50+ satisfied clients worldwide
            </span>
          </div>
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
