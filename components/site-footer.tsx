"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export function SiteFooter() {
  const [currentYear, setCurrentYear] = useState("")

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString())
  }, [])

  return (
    <footer className="w-full border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 md:gap-10 lg:gap-16">
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold">About Treez Enterprise</h3>
            <p className="mt-3 text-sm text-slate-600">
              We build intelligent software (AI, mobile, web) and deliver innovative smart home automation solutions for modern
              businesses.
            </p>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold">Software AI Development</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/services" className="hover:text-slate-900">
                  AI Tools & Automation
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-slate-900">
                  Mobile Applications
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-slate-900">
                  Websites & Web Apps
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold">Real Estate Solutions</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/services" className="hover:text-slate-900">
                  Home Automation
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-slate-900">
                  Interior Designing
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-slate-900">
                  Channel Partner
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="mailto:hello@treez-enterprise.com" className="hover:text-slate-900" aria-label="Email us">
                  support@treezenterprise.com
                  technical@treezenterprise.com
                </a>
              </li>
              <li>
                <a href="tel:+10000000000" className="hover:text-slate-900" aria-label="Call us">
                  +91 6364585353 - 6364795353
                </a>
              </li>
              <li className="text-slate-500">Mon–Fri · 9:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6">
          <div className="flex flex-col items-center text-center gap-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:text-left">
            <p>&copy; {currentYear || "2024"} Treez Enterprise. All rights reserved.</p>
            <p className="text-slate-500">Software AI Development • Real Estate Solutions</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
