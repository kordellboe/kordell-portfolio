"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Download, FileText } from "lucide-react"

export function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false)

  const handleDownload = () => {
    // This would trigger the actual resume download
    console.log("Downloading resume...")
    // You can replace this with actual download logic
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="text-lg px-8 py-6">
          <FileText className="mr-2 h-5 w-5" />
          View Resume
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Resume - Kordell Boehning</span>
            <Button variant="outline" size="sm" onClick={handleDownload} className="ml-4 bg-transparent">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4 h-[70vh] overflow-y-auto">
          {/* Resume content - you can replace this with an embedded PDF or formatted resume */}
          <div className="space-y-6 p-4 bg-card rounded-lg">
            <div className="text-center border-b pb-4">
              <h1 className="text-2xl font-bold">Kordell Boehning</h1>
              <p className="text-sm">(509) 201-4808 | KordellBoehning1@gmail.com</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-primary">Objective</h2>
              <p className="text-sm">
                Motivated cybersecurity and cloud app developer seeking a summer internship or junior role to apply
                real-world problem-solving and cloud security skills.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-primary">Education</h2>
              <div className="mb-2">
                <h3 className="font-medium">Brigham Young University-Idaho, Rexburg, ID</h3>
                <p className="text-sm text-muted-foreground">
                  Bachelor of Science in Cybersecurity (Expected Fall 2026)
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-primary">Experience</h2>
              <div className="mb-4">
                <h3 className="font-medium">Mobile App Development – Freelance / Contract Work</h3>
                <p className="text-sm text-muted-foreground mb-2">June 2025 – Present</p>
                <ul className="text-sm space-y-1 ml-4">
                  <li>• Designing a restaurant food delivery app with VIP rewards and secure payment features.</li>
                  <li>• Building a proprietary task list app for a business client (cross-platform, in progress).</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-primary">Technical Skills</h2>
              <div className="text-sm space-y-2">
                <p>
                  <strong>Languages:</strong> Python (basic), SQL (basic)
                </p>
                <p>
                  <strong>Tools:</strong> Wireshark, Kali Linux, AWS, Security Onion, Cisco Packet Tracer, Xcode, VS
                  Code, Cursor, CLI/Terminal
                </p>
                <p>
                  <strong>Core Concepts:</strong> SOC Monitoring, Incident Response, Threat Intelligence, Database
                  Integration, API Development
                </p>
                <p>
                  <strong>Certifications:</strong> CompTIA Security+ (completed), CCNA (in progress), PSAA (completed)
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
