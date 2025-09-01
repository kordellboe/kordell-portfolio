"use client"

import { Mail, Phone, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4 hover:bg-muted">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Portfolio
            </Button>
          </Link>
        </div>

        <Card className="professional-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl gradient-text">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-lg border border-border">
              <div className="p-3 rounded-lg bg-primary">
                <Mail className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-medium text-foreground">Email</div>
                <div className="text-muted-foreground">KordellBoehning1@gmail.com</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-lg border border-border">
              <div className="p-3 rounded-lg bg-primary">
                <Phone className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="font-medium text-foreground">Phone</div>
                <div className="text-muted-foreground">(509) 201-4808</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
