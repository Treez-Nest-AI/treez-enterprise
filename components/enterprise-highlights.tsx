import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

const tech = [
  { 
    title: "AI Tools Development", 
    desc: "Custom LLM workflows, automation, and domain-specific assistants.",
    image: "/developer-coding-ai-applications.png",
    shape: "rounded-2xl",
    // color: "from-purple-500 to-pink-500"
  },
  { 
    title: "Mobile App Development", 
    desc: "iOS and Android apps with robust APIs and analytics.",
    image: "/team-collaborating-in-office.png",
    shape: "rounded-2xl",
    // color: "from-blue-500 to-cyan-500"
  },
  { 
    title: "Website & Platform", 
    desc: "High-performance web platforms with modern stacks.",
    image: "/modern-office-collaboration.png",
    shape: "rounded-2xl",
    // color: "from-emerald-500 to-teal-500"
  },
]

const smartHome = [
  { 
    title: "Home Automation", 
    desc: "Smart lighting, security systems, and IoT device integration.",
    image: "/modern-commercial-building.png",
    shape: "rounded-2xl",
    // color: "from-orange-500 to-red-500"
  },
  { 
    title: "Interior Designing", 
    desc: "Modern, functional, and aesthetically pleasing space design.",
    image: "/contemporary-real-estate-building-exterior.png",
    shape: "rounded-2xl",
    // color: "from-pink-500 to-rose-500"
  },
  { 
    title: "Channel Partner", 
    desc: "Strategic partnerships and distribution network solutions.",
    image: "/team-collaborating-in-office.png",
    shape: "rounded-2xl",
    // color: "from-indigo-500 to-purple-500"
  },
]

export function EnterpriseHighlights() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4 animate-fade-in-up">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Our Core Services
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4 animate-fade-in-up animation-delay-200">Comprehensive Solutions</h2>
        <p className="text-slate-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-400">
          We deliver comprehensive solutions combining cutting-edge software development with innovative smart home technologies.
        </p>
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
              <h3 className="text-2xl font-semibold">Software Development</h3>
            </div>
            <p className="text-slate-600 animate-fade-in-up animation-delay-800 max-w-2xl mx-auto">
              We focus primarily on technical delivery—AI, apps, and web—built for scale and reliability.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tech.map((item, index) => (
              <Card key={item.title} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white card-hover animate-fade-in-up overflow-hidden" style={{animationDelay: `${1000 + index * 200}ms`}}>
                <div className="relative">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={`object-cover transition-transform duration-500 group-hover:scale-110 ${item.shape}`}
                    />
                    {/* <div className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div> */}
                  </div>
                  <div className="absolute top-3 right-3">
                    
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base group-hover:text-emerald-700 transition-colors">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors">{item.desc}</CardContent>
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
              <h3 className="text-2xl font-semibold">Real Estate Services</h3>
            </div>
            <p className="text-slate-600 animate-fade-in-up animation-delay-800 max-w-2xl mx-auto">
              Innovative solutions for modern homes and businesses, investing and leasing.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {smartHome.map((item, index) => (
              <Card key={item.title} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white card-hover animate-fade-in-up overflow-hidden" style={{animationDelay: `${1000 + index * 200}ms`}}>
                <div className="relative">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={`object-cover transition-transform duration-500 group-hover:scale-110 ${item.shape}`}
                    />
                    {/* <div className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div> */}
                  </div>
                 
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base group-hover:text-emerald-700 transition-colors">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600 group-hover:text-slate-700 transition-colors">{item.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
