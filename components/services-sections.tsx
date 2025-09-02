import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

export function ServicesIntro() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium animate-fade-in-up">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          Our Services
        </div>
        <h1 className="text-balance text-2xl sm:text-3xl font-semibold leading-tight md:text-4xl animate-fade-in-up animation-delay-200">
          Software-First Services with 
          <span className="text-gradient block">Real Estate Expertise</span>
        </h1>
        <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-600 animate-fade-in-up animation-delay-400">
          From AI tools to smart home automation platforms, we deliver end-to-end solutions that are reliable, secure, and
          measurable.
        </p>
      </div>
    </section>
  )
}

export function ServicesGrids() {
  const software = [
    { 
      title: "AI Tools & Automation", 
      desc: "LLM agents, data pipelines, process automation.",
      image: "/developer-coding-ai-applications.png",
      shape: "rounded-2xl",
      // color: "from-purple-500 to-pink-500"
    },
    { 
      title: "Mobile Development", 
      desc: "Native and cross-platform apps with analytics.",
      image: "/team-collaborating-in-office.png",
      shape: "rounded-2xl",
      // color: "from-blue-500 to-cyan-500"
    },
    { 
      title: "Web Platforms", 
      desc: "SEO-friendly, accessible, and blazing fast.",
      image: "/modern-office-collaboration.png",
      shape: "rounded-2xl",
      // color: "from-emerald-500 to-teal-500"
    },
    { 
      title: "Cloud & DevOps", 
      desc: "CI/CD, observability, and infrastructure-as-code.",
      image: "/developer-coding-on-laptop-in-modern-office.png",
      shape: "rounded-2xl",
      // color: "from-indigo-500 to-purple-500"
    },
    { 
      title: "UI/UX Design", 
      desc: "User research, wireframes, and polished design systems.",
      image: "/modern-commercial-building.png",
      shape: "rounded-2xl",
      // color: "from-orange-500 to-red-500"
    },
    { 
      title: "Systems Integration", 
      desc: "APIs, auth, and third-party integrations.",
      image: "/contemporary-real-estate-building-exterior.png",
      shape: "rounded-2xl",
      // color: "from-teal-500 to-cyan-500"
    },
  ]

  const realEstate = [
    { 
      title: "Home Automation", 
      desc: "Smart lighting, security systems, IoT device integration, and energy management.",
      image: "/modern-commercial-building.png",
      shape: "rounded-2xl",
      // color: "from-orange-500 to-red-500"
    },
    { 
      title: "Interior Designing", 
      desc: "Modern, functional, and aesthetically pleasing space design solutions.",
      image: "/contemporary-real-estate-building-exterior.png",
      shape: "rounded-2xl",
      // color: "from-pink-500 to-rose-500"
    },
    { 
      title: "Channel Partner", 
      desc: "Strategic partnerships, distribution networks, and business development.",
      image: "/team-collaborating-in-office.png",
      shape: "rounded-2xl",
      // color: "from-indigo-500 to-purple-500"
    },
  ]

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Services Grid - Step by Step Layout */}
      <div className="space-y-12">
        {/* Software Development Section */}
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-up animation-delay-600">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold">Software Development</h2>
            </div>
            <p className="text-slate-600 animate-fade-in-up animation-delay-800 max-w-2xl mx-auto">
              We focus primarily on technical delivery—AI, apps, and web—built for scale and reliability.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {software.map((s, index) => (
              <Card key={s.title} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white card-hover animate-fade-in-up overflow-hidden" style={{animationDelay: `${1000 + index * 200}ms`}}>
                <div className="relative">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      className={`object-cover transition-transform duration-500 group-hover:scale-110 ${s.shape}`}
                    />
                    {/* <div className={`absolute inset-0 bg-gradient-to-t ${s.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div> */}
                  </div>
                  <div className="absolute top-3 right-3">
                    {/* <div className={`h-6 w-6 ${s.shape} bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <div className={`h-3 w-3 ${s.shape} bg-gradient-to-r ${s.color}`}></div>
                    </div> */}
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base group-hover:text-emerald-700 transition-colors">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors">{s.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Real Estate Services Section */}
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in-up animation-delay-600">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold">Real Estate Services</h2>
            </div>
            <p className="text-slate-600 animate-fade-in-up animation-delay-800 max-w-2xl mx-auto">
              Innovative solutions for modern homes and businesses, investing and leasing.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {realEstate.map((s, index) => (
              <Card key={s.title} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white card-hover animate-fade-in-up overflow-hidden" style={{animationDelay: `${1000 + index * 200}ms`}}>
                <div className="relative">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      className={`object-cover transition-transform duration-500 group-hover:scale-110 ${s.shape}`}
                    />
                    {/* <div className={`absolute inset-0 bg-gradient-to-t ${s.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div> */}
                  </div>
                  <div className="absolute top-3 right-3">
                    {/* <div className={`h-6 w-6 ${s.shape} bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <div className={`h-3 w-3 ${s.shape} bg-gradient-to-r ${s.color}`}></div>
                    </div> */}
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base group-hover:text-emerald-700 transition-colors">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors">{s.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
