import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ServicesIntro() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="text-center space-y-4">
        <Badge className="bg-emerald-600 hover:bg-emerald-700">Services</Badge>
        <h1 className="text-balance text-2xl sm:text-3xl font-semibold leading-tight md:text-4xl">
          Software-first services with Real Estate Expertise
        </h1>
        <p className="max-w-3xl mx-auto text-sm sm:text-base text-slate-600">
          From AI tools to smart home automation platforms, we deliver end-to-end solutions that are reliable, secure, and
          measurable.
        </p>
      </div>
    </section>
  )
}

export function ServicesGrids() {
  const software = [
    { title: "AI Tools & Automation", desc: "LLM agents, data pipelines, process automation." },
    { title: "Mobile Development", desc: "Native and cross-platform apps with analytics." },
    { title: "Web Platforms", desc: "SEO-friendly, accessible, and blazing fast." },
    { title: "Cloud & DevOps", desc: "CI/CD, observability, and infrastructure-as-code." },
    { title: "UI/UX Design", desc: "User research, wireframes, and polished design systems." },
    { title: "Systems Integration", desc: "APIs, auth, and third-party integrations." },
  ]

  const realEstate = [
    { title: "Home Automation", desc: "Smart lighting, security systems, IoT device integration, and energy management." },
    { title: "Interior Designing", desc: "Modern, functional, and aesthetically pleasing space design solutions." },
    { title: "Channel Partner", desc: "Strategic partnerships, distribution networks, and business development." },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      {/* Services Grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Software Development */}
        <div className="space-y-6">
          <div className="text-center lg:text-left">
            <h2 className="text-xl font-semibold mb-3">Software Development</h2>
            <p className="text-slate-600">
              We focus primarily on technical delivery—AI, apps, and web—built for scale and reliability.
            </p>
          </div>
          <div className="grid gap-4">
            {software.map((s) => (
              <Card key={s.title} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{s.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Real Estate Solutions */}
        <div className="space-y-6">
          <div className="text-center lg:text-left">
            <h2 className="text-xl font-semibold mb-3">Real Estate Solutions</h2>
            <p className="text-slate-600">
              Innovative solutions for modern homes and businesses, investing and leasing.
            </p>
          </div>
          <div className="grid gap-4">
            {realEstate.map((s) => (
              <Card key={s.title} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{s.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{s.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
