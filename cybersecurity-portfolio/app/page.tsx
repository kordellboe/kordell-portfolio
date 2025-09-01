"use client"

import type React from "react"
import Link from "next/link"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Smartphone, Clock, Award, ExternalLink, Mail, Phone, Zap, Code, Database, Menu, X } from "lucide-react"
import { ResumeModal } from "@/components/resume-modal"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
  }
}

export default function Portfolio() {
  const [socHours, setSocHours] = useState(3)
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sectionsRef = useRef<(HTMLElement | null)[]>([])
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set())

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "-50px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = sectionsRef.current.indexOf(entry.target as HTMLElement)
        if (entry.isIntersecting) {
          console.log("[v0] Section", index, "is now visible")
          setVisibleSections((prev) => new Set([...prev, index]))
        }
      })
    }, observerOptions)

    const startObserver = () => {
      sectionsRef.current.forEach((section, index) => {
        if (section) {
          console.log("[v0] Observing section", index)
          observer.observe(section)
        }
      })
    }

    setTimeout(startObserver, 100)

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  const addToRefs = (el: HTMLElement | null, index: number) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current[index] = el
      console.log("[v0] Added section", index, "to refs")
    }
  }

  const certifications = [
    {
      name: "CompTIA Security+",
      status: "Completed",
      description:
        "Industry-standard cybersecurity certification covering network security, compliance, and operational security.",
      icon: Shield,
    },
    {
      name: "TCM PSAA",
      status: "Completed",
      description:
        "Practical Security Assessment and Analysis certification focusing on hands-on penetration testing skills.",
      icon: Award,
    },
    {
      name: "CCNA",
      status: "In Progress",
      description: "Cisco Certified Network Associate certification for networking fundamentals and routing protocols.",
      icon: Shield,
    },
  ]

  const projects = [
    {
      title: "ReelGuide - AI Movie Discovery Platform",
      description:
        "Sophisticated iOS app with SwiftUI and Firebase backend. Features AI-powered recommendations, social networking, real-time ratings, and comprehensive movie database integration.",
      tech: ["SwiftUI", "Firebase", "TMDB API", "YouTube API", "AI Integration", "Real-time Sync"],
      status: "App Store",
      link: "https://apps.apple.com/us/app/reelguide/id6743954944",
      details:
        "Built complete backend infrastructure with Firestore, implemented secure authentication, created social networking features, and integrated multiple APIs for comprehensive movie discovery experience.",
      icon: Smartphone,
    },
    {
      title: "omniflow - Student Productivity Suite",
      description:
        "Comprehensive productivity app with Canvas LMS integration, budget tracking, focus timers, and wellness features. Includes advanced security with field-level encryption.",
      tech: ["SwiftUI", "Firebase", "Canvas API", "CryptoKit", "Background Tasks", "FamilyControls"],
      status: "App Store",
      link: "https://apps.apple.com/us/app/omniflow-productivity/id6751444495",
      details:
        "Designed complex data architecture, implemented Canvas calendar synchronization, built encryption layer for sensitive data, and created comprehensive productivity tracking system.",
      icon: Zap,
    },
    {
      title: "Personal Website",
      description: "Deployed personal website on AWS EC2 using modern web technologies and cloud infrastructure.",
      tech: ["HTML", "CSS", "JavaScript", "AWS EC2"],
      status: "Deployed",
      link: "#",
      details: "School project demonstrating cloud deployment and web development fundamentals.",
      icon: Code,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "nav-blur" : "bg-transparent"}`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ThemeToggle />
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-primary transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("certifications")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Certifications
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("soc-hours")}
                className="text-foreground hover:text-primary transition-colors"
              >
                SOC Hours
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsNavOpen(!isNavOpen)}
                className="p-2 text-foreground hover:text-primary transition-colors"
              >
                {isNavOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {isNavOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border">
              <div className="flex flex-col gap-4 pt-4">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("certifications")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Certifications
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("soc-hours")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  SOC Hours
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section id="about" className="relative py-32 px-4 min-h-screen flex items-center" ref={(el) => addToRefs(el, 0)}>
        <div
          className={`relative max-w-4xl mx-auto text-center transition-all duration-1000 ${
            visibleSections.has(0) ? "animate-fade-in-up opacity-100" : "opacity-0 translate-y-10"
          } w-full`}
        >
          <div className="mb-12 relative">
            <div className="w-32 h-32 mx-auto relative group">
              <Image
                src="/kb-logo-new.png"
                alt="KB Logo"
                width={128}
                height={128}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance gradient-text">Kordell Boehning</h1>
          <p className="text-xl md:text-2xl mb-8 text-pretty text-muted-foreground font-medium">
            Cybersecurity Student
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
            Motivated cybersecurity student and cloud app developer seeking opportunities to apply real-world
            problem-solving and cloud security skills in dynamic environments.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ResumeModal />
            <Link href="/contact">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 shimmer-button bg-transparent">
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Button>
            </Link>
          </div>
          {process.env.NODE_ENV === "development" && (
            <div className="fixed top-20 left-4 bg-black/80 text-white p-2 rounded text-xs z-50">
              Visible sections: {Array.from(visibleSections).join(", ")}
            </div>
          )}
        </div>
      </section>

      <section id="soc-hours" className="py-16 px-4 bg-muted/30" ref={(el) => addToRefs(el, 1)}>
        <div className="max-w-4xl mx-auto">
          <h2
            className={`text-4xl font-bold text-center mb-12 gradient-text transition-all duration-700 ${
              visibleSections.has(1) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            SOC Experience Tracker
          </h2>
          <Card
            className={`max-w-md mx-auto professional-card transition-all duration-700 delay-200 ${
              visibleSections.has(1) ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-xl">
                <Clock className="h-6 w-6 text-primary animate-pulse" />
                Current SOC Hours
              </CardTitle>
              <CardDescription>Security Operations Center Experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold gradient-text mb-2">{socHours}</div>
                <div className="text-sm text-muted-foreground">Hours Logged</div>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill animate-progress"
                  style={{ "--progress-width": `${(socHours / 100) * 100}%` } as React.CSSProperties}
                ></div>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                Building hands-on experience in threat detection, incident response, and security monitoring
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="certifications" className="py-16 px-4" ref={(el) => addToRefs(el, 2)}>
        <div className="max-w-6xl mx-auto">
          <h2
            className={`text-4xl font-bold text-center mb-12 gradient-text transition-all duration-700 ${
              visibleSections.has(2) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Certifications
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className={`professional-card transition-all duration-700 ${
                  visibleSections.has(2) ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary">
                      <cert.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <Badge variant={cert.status === "Completed" ? "default" : "secondary"}>{cert.status}</Badge>
                  </div>
                  <CardTitle className="text-xl">{cert.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">{cert.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-16 px-4 bg-muted/30" ref={(el) => addToRefs(el, 3)}>
        <div className="max-w-6xl mx-auto">
          <h2
            className={`text-4xl font-bold text-center mb-12 gradient-text transition-all duration-700 ${
              visibleSections.has(3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Projects & Applications
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className={`professional-card transition-all duration-700 hover:scale-105 ${
                  visibleSections.has(3) ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary">
                        <project.icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <Badge variant="outline" className="text-primary border-primary">
                        {project.status}
                      </Badge>
                    </div>
                    {project.link !== "#" ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                      </a>
                    ) : (
                      <ExternalLink className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
                  {project.details && (
                    <div className="text-xs text-muted-foreground leading-relaxed border-l-2 border-primary/30 pl-3 bg-muted/50 p-3 rounded-r">
                      <strong>Technical Implementation:</strong> {project.details}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4" ref={(el) => addToRefs(el, 4)}>
        <div className="max-w-4xl mx-auto">
          <h2
            className={`text-4xl font-bold text-center mb-12 gradient-text transition-all duration-700 ${
              visibleSections.has(4) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card
              className={`professional-card transition-all duration-700 ${
                visibleSections.has(4) ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 rounded-lg bg-primary">
                    <Shield className="h-6 w-6 text-primary-foreground" />
                  </div>
                  Security & Networking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    "SOC Monitoring",
                    "Incident Response",
                    "Threat Intelligence",
                    "Wireshark",
                    "Kali Linux",
                    "Security Onion",
                    "Cisco Packet Tracer",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary/20 hover:border-primary transition-all duration-300"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card
              className={`professional-card transition-all duration-700 delay-200 ${
                visibleSections.has(4) ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 rounded-lg bg-primary">
                    <Database className="h-6 w-6 text-primary-foreground" />
                  </div>
                  Development & Cloud
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "SQL",
                    "AWS",
                    "Firebase",
                    "SwiftUI",
                    "Xcode",
                    "VS Code",
                    "CLI/Terminal",
                    "API Development",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary/20 hover:border-primary transition-all duration-300"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-4 bg-muted/30" ref={(el) => addToRefs(el, 5)}>
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className={`text-4xl font-bold mb-8 gradient-text transition-all duration-700 ${
              visibleSections.has(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Get In Touch
          </h2>
          <div
            className={`space-y-6 mb-8 transition-all duration-700 delay-200 ${
              visibleSections.has(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <a
              href="mailto:KordellBoehning1@gmail.com?subject=Portfolio Contact&body=Hi Kordell, I found your portfolio and would like to connect."
              className="flex items-center justify-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-primary group-hover:scale-110 transition-transform duration-300">
                <Mail className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg">KordellBoehning1@gmail.com</span>
            </a>
            <a
              href="tel:+15092014808"
              className="flex items-center justify-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-primary group-hover:scale-110 transition-transform duration-300">
                <Phone className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg">(509) 201-4808</span>
            </a>
          </div>
          <div
            className={`transition-all duration-700 delay-400 ${
              visibleSections.has(5) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <ResumeModal />
          </div>
        </div>
      </section>
    </div>
  )
}
