import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function HeroEnterprise() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 md:items-center lg:gap-12">
        <div className="space-y-4 sm:space-y-6">
          <div className="flex items-center gap-2 animate-fade-in-up">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center">
              <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">Treez Enterprise</p>
          </div>
          
          <h1 className="text-balance text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl lg:text-5xl hero-text-reveal">
            Developing AI Tools & Applications 
            <span className="text-gradient block">with Real Estate Services</span>
          </h1>
          
          <p className="text-pretty text-sm sm:text-base text-slate-600 animate-fade-in-up animate-stagger-1">
            We specialize in AI tools, mobile applications, and web platforms that accelerate business growth—while
            delivering innovative home automation, interior design, and channel partner solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 animate-fade-in-up animate-stagger-2">
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 w-full sm:w-auto btn-animate btn-bounce group">
              <Link href="/services" className="flex items-center gap-2">
                <svg className="h-4 w-4 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                Explore Services
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto border-2 border-emerald-600 hover:border-emerald-700 btn-animate btn-bounce group">
              <Link href="/contact" className="flex items-center gap-2">
                <svg className="h-4 w-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative order-last md:order-last">
          <div className="grid gap-4 md:gap-6">
            {/* Large AI & Software Animation */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-2xl overflow-hidden">
                <div className="w-full h-64 sm:h-72 md:h-80 relative">
                  {/* Background Grid */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <defs>
                        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#10b981" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100" height="100" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* Central AI Hub */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                  </div>

                  {/* Software Development Elements */}
                  {/* Code Editor */}
                  <div className="absolute top-4 left-4 w-32 h-20 bg-slate-800/80 rounded-lg p-3 border border-emerald-400/30">
                    <div className="space-y-1">
                      <div className="h-2 bg-emerald-400/60 rounded w-3/4 animate-pulse"></div>
                      <div className="h-2 bg-blue-400/60 rounded w-1/2 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                      <div className="h-2 bg-purple-400/60 rounded w-2/3 animate-pulse" style={{animationDelay: '1s'}}></div>
                    </div>
                    <div className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
                  </div>

                  {/* Database */}
                  <div className="absolute top-4 right-4 w-24 h-16 bg-slate-800/80 rounded-lg p-2 border border-blue-400/30">
                    <div className="space-y-1">
                      <div className="h-1.5 bg-blue-400/60 rounded w-full"></div>
                      <div className="h-1.5 bg-blue-400/60 rounded w-3/4"></div>
                      <div className="h-1.5 bg-blue-400/60 rounded w-1/2"></div>
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  </div>

                  {/* Mobile App */}
                  <div className="absolute bottom-4 left-4 w-16 h-24 bg-slate-800/80 rounded-lg p-2 border border-purple-400/30">
                    <div className="space-y-1">
                      <div className="h-1 bg-purple-400/60 rounded w-full"></div>
                      <div className="h-1 bg-purple-400/60 rounded w-2/3"></div>
                      <div className="h-1 bg-purple-400/60 rounded w-1/2"></div>
                      <div className="h-1 bg-purple-400/60 rounded w-3/4"></div>
                    </div>
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  </div>

                  {/* Cloud Computing */}
                  <div className="absolute bottom-4 right-4 w-28 h-16 bg-slate-800/80 rounded-lg p-2 border border-cyan-400/30">
                    <div className="flex items-center justify-center h-full">
                      <svg className="w-8 h-8 text-cyan-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                      </svg>
                    </div>
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                  </div>

                  {/* Data Flow Lines */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                    <defs>
                      <linearGradient id="dataFlow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge> 
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Central connections */}
                    <line x1="200" y1="150" x2="80" y2="50" stroke="url(#dataFlow)" strokeWidth="2" filter="url(#glow)">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
                    </line>
                    <line x1="200" y1="150" x2="320" y2="50" stroke="url(#dataFlow)" strokeWidth="2" filter="url(#glow)">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" begin="0.5s" />
                    </line>
                    <line x1="200" y1="150" x2="80" y2="250" stroke="url(#dataFlow)" strokeWidth="2" filter="url(#glow)">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" begin="1s" />
                    </line>
                    <line x1="200" y1="150" x2="320" y2="250" stroke="url(#dataFlow)" strokeWidth="2" filter="url(#glow)">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" begin="1.5s" />
                    </line>

                    {/* Floating data particles */}
                    <circle cx="140" cy="100" r="3" fill="#10b981" opacity="0.8">
                      <animate attributeName="cy" values="100;80;100" dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="260" cy="100" r="2" fill="#3b82f6" opacity="0.8">
                      <animate attributeName="cy" values="100;80;100" dur="3s" repeatCount="indefinite" begin="0.5s" />
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" begin="0.5s" />
                    </circle>
                    <circle cx="140" cy="200" r="2.5" fill="#8b5cf6" opacity="0.8">
                      <animate attributeName="cy" values="200;220;200" dur="3s" repeatCount="indefinite" begin="1s" />
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" begin="1s" />
                    </circle>
                    <circle cx="260" cy="200" r="2" fill="#06b6d4" opacity="0.8">
                      <animate attributeName="cy" values="200;220;200" dur="3s" repeatCount="indefinite" begin="1.5s" />
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" begin="1.5s" />
                    </circle>
                  </svg>

                  {/* Floating Tech Icons */}
                  <div className="absolute top-1/4 left-1/3 animate-float">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <span className="text-emerald-400 text-xs font-bold">AI</span>
                    </div>
                  </div>
                  <div className="absolute top-1/3 right-1/4 animate-float" style={{animationDelay: '1s'}}>
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <span className="text-blue-400 text-xs font-bold">ML</span>
                    </div>
                  </div>
                  <div className="absolute bottom-1/3 left-1/4 animate-float" style={{animationDelay: '2s'}}>
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <span className="text-purple-400 text-xs font-bold">API</span>
                    </div>
                  </div>
                  <div className="absolute bottom-1/4 right-1/3 animate-float" style={{animationDelay: '3s'}}>
                    <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <span className="text-cyan-400 text-xs font-bold">DB</span>
                    </div>
                  </div>
                </div>
                
                {/* Overlay with floating elements */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
                    <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border shadow-lg hover-lift animate-fade-in-up animation-delay-400">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-900">10+</div>
                    <div className="text-xs text-slate-600">Projects Delivered</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border shadow-lg hover-lift animate-fade-in-up animation-delay-600">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-slate-900">99.9%</div>
                    <div className="text-xs text-slate-600">Uptime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
