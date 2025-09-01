import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const tech = [
  { title: "AI Tools Development", desc: "Custom LLM workflows, automation, and domain-specific assistants." },
  { title: "Mobile App Development", desc: "iOS and Android apps with robust APIs and analytics." },
  { title: "Website & Platform", desc: "High-performance web platforms with modern stacks." },
]

const smartHome = [
  { title: "Home Automation", desc: "Smart lighting, security systems, and IoT device integration." },
  { title: "Interior Designing", desc: "Modern, functional, and aesthetically pleasing space design." },
  { title: "Channel Partner", desc: "Strategic partnerships and distribution network solutions." },
]

export function EnterpriseHighlights() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Our Core Services</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          We deliver comprehensive solutions combining cutting-edge software development with innovative smart home technologies.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Software Development */}
        <div className="space-y-6">
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-semibold mb-3">Software Development</h3>
            <p className="text-slate-600">
              We focus primarily on technical delivery—AI, apps, and web—built for scale and reliability.
            </p>
          </div>
          <div className="grid gap-4">
            {tech.map((item) => (
              <Card key={item.title} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{item.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Smart Home Solutions */}
        <div className="space-y-6">
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-semibold mb-3">Real Estate Solutions</h3>
            <p className="text-slate-600">
              Innovative solutions for modern homes and businesses, investing and leasing.
            </p>
          </div>
          <div className="grid gap-4">
            {smartHome.map((item) => (
              <Card key={item.title} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">{item.desc}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
