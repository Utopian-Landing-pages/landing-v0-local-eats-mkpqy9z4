'use client'

import React from "react"

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowRight, Utensils } from 'lucide-react'
import { useState } from 'react'

export default function Hero() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Waitlist signup:', email)
    // Handle waitlist signup
    alert(`Thanks for joining! We'll be in touch at ${email}`)
    setEmail('')
  }

  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Icon */}
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Utensils className="h-12 w-12 text-primary" />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Tired of High Delivery Fees?{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Support Local Restaurants!
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mb-10 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl md:text-2xl">
            Local Eats connects you with your favorite local eateries, offering lower fees and a focus on community.
          </p>

          {/* Waitlist Form */}
          <form onSubmit={handleSubmit} className="mx-auto mb-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 flex-1 bg-background text-base"
            />
            <Button type="submit" size="lg" className="h-12 gap-2 whitespace-nowrap px-8 text-base font-semibold">
              Join the Waitlist
              <ArrowRight className="h-5 w-5" />
            </Button>
          </form>

          {/* Social Proof */}
          <p className="text-sm text-muted-foreground">
            Join <span className="font-semibold text-foreground">2,500+</span> locals already on the waitlist
          </p>
        </div>
      </div>
    </section>
  )
}
