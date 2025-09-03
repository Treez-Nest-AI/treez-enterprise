import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CareerIntro() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <h1 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">Join Treez Enterprise</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        We’re a software-first team solving real problems for businesses and the built environment.
      </p>
    </section>
  )
}

export function OpenRoles() {
  const roles = [
    { title: "AI Engineer", 
      type: "Full-time", 
      location: "On-Site", 
      desc: "Build domain-specific AI tools and agents." },
    {
      title: "Mobile Developer",
      type: "Full-time",
      location: "On-Site",
      desc: "iOS/Android apps with modern UI and analytics.",
    },
    {
      title: "Product Manager",
      type: "Full-time",
      location: "On-Site",
      desc: "Lead product strategy and development for smart home solutions and software products.",
    },
    {
      title: "UI/UX Designer",
      type: "Full-time",
      location: "On-Site",
      desc: "Create intuitive and beautiful user experiences for web, mobile, and smart home applications.",
    },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="grid gap-4 sm:grid-cols-2">
        {roles.map((r) => (
          <Card key={r.title}>
            <CardHeader>
              <CardTitle className="text-base">{r.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-600">
              <p>
                <span className="font-medium text-slate-900">Type:</span> {r.type}
              </p>
              <p>
                <span className="font-medium text-slate-900">Location:</span> {r.location}
              </p>
              <p>{r.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-600">
        Don’t see the right role? Send your resume to technical@treezenterprise.com
      </p>
    </section>
  )
}
