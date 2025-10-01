"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useEffect, useRef } from "react"

const COLORS = ["#facc15", "#a78bfa", "#4ade80", "#fb923c"]

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomShape(i: number) {
  const shapes = ["triangle", "circle", "square"]
  return shapes[i % shapes.length]
}

function AnimatedGrains({ count = 30 }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const div = ref.current
    if (!div) return

    const elements = Array.from(div.children)
    elements.forEach((item, i) => {
      const duration = randomInt(5000, 11000)
      const delay = randomInt(0, 3000)
      const translateY = randomInt(30, 70)
      item.animate(
        [
          { transform: `translateY(0px)` },
          { transform: `translateY(${translateY}px)` },
          { transform: `translateY(0px)` },
        ],
        {
          duration,
          delay,
          iterations: Infinity,
          direction: "alternate",
          easing: "ease-in-out",
        }
      )
    })
  }, [])

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const shape = randomShape(i)
        const color = COLORS[i % COLORS.length]
        const commonProps = {
          key: i,
          style: {
            position: "absolute" as const,
            left: `${randomInt(2, 98)}%`,
            top: `${randomInt(2, 98)}%`,
            opacity: 0.5,
            zIndex: 0,
          },
          width: 20,
          height: 20,
        }

        if (shape === "triangle")
          return (
            <svg {...commonProps} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="6,0 12,12 0,12" fill={color} />
            </svg>
          )
        if (shape === "circle")
          return (
            <svg {...commonProps} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="6" cy="6" r="6" fill={color} />
            </svg>
          )
        if (shape === "square")
          return (
            <svg {...commonProps} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="12" height="12" fill={color} />
            </svg>
          )
        return null
      })}
    </div>
  )
}

export function Testimonials() {
  const testimonials = [
    {
      name: "Ramavath Anil Kumar",
      rating: 5,
      text: "The instructors at Andhra Chess Academy transformed my game completely. I went from a beginner to winning local tournaments in just 6 months!",
      title: "Tournament Winner",
    },
    {
      name: "Ameerpet Anji",
      rating: 5,
      text: "Excellent teaching methodology and personalized attention. The strategic concepts I learned here have made me a much stronger player.",
      title: "Club Champion",
    },
    {
      name: "Aman Sharma",
      rating: 5,
      text: "My daughter loves the junior program. The coaches are patient and make learning chess fun and engaging for young minds.",
      title: "Parent",
    },
  ]

  return (
    <section className="relative py-20 px-6 sm:px-8 lg:px-10 bg-black bg-opacity-90 overflow-hidden">
      <AnimatedGrains count={30} />
      {/* Gradient circles at corners */}
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-yellow-400 opacity-20 blur-[100px] top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-purple-400 opacity-15 blur-[80px] top-0 right-0 translate-x-1/2 -translate-y-1/2" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-green-400 opacity-15 blur-[80px] bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-orange-400 opacity-15 blur-[80px] bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold uppercase text-yellow-400 mb-4 tracking-widest">
            What Our Students Say
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-semibold">
            Join thousands of satisfied students who have mastered chess with us
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-gray-900 bg-opacity-70 backdrop-blur-lg border border-yellow-400 rounded-lg shadow-lg"
            >
              <CardContent className="p-8">
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 italic font-light leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="text-yellow-400 font-bold text-lg">{testimonial.name}</p>
                  <p className="text-white text-sm uppercase tracking-wide">{testimonial.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
