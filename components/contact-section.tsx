"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(formData: FormData) {
    setStatus("sending")
    setError(null)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      })
      if (!res.ok) throw new Error("Failed to send")
      setStatus("sent")
    } catch (e: any) {
      setError(e?.message || "Something went wrong")
      setStatus("error")
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-balance text-2xl sm:text-3xl font-semibold leading-tight md:text-4xl">Contact Us</h1>
          <p className="mt-3 max-w-prose text-sm sm:text-base text-slate-600">
            Tell us about your software or smart home automation needs. We typically reply within one business day.
          </p>

          <div className="mt-6 sm:mt-8 space-y-2 text-sm text-slate-600">
            <p>
              <span className="font-medium text-slate-900">Email:</span> technical@treezenterprise.com
            </p>
            <p>
              <span className="font-medium text-slate-900">Office:</span> Candeur Carlisle, ITPL Main Rd, B Narayanapura, Mahadevapura, Bengaluru, Karnataka 560048
            </p>
          </div>
        </div>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            onSubmit(new FormData(e.currentTarget))
          }}
          aria-label="Contact form"
        >
          <div className="grid gap-4">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input id="name" name="name" placeholder="Your name" required />
            </div>

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>

            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea id="message" name="message" rows={5} placeholder="Tell us about your project..." required />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </Button>
            {status === "sent" && <p className="text-sm text-emerald-700">Thanks! We’ll be in touch soon.</p>}
            {status === "error" && <p className="text-sm text-red-600">{error}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
