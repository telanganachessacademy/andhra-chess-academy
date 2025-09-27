"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Crown, Target, Trophy } from "lucide-react"
import Link from "next/link"

const COLORS = ["#facc15", "#a78bfa", "#4ade80", "#fb923c"]

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomShape(i: number) {
  const shapes = ["triangle", "circle", "square"]
  return shapes[i % shapes.length]
}

export function AnimatedGrains({ count = 30 }) {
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

export function FeaturedCourses() {
  const courses = [
    {
      icon: Crown,
      title: "Beginner Mastery",
      description: "Learn the fundamentals of chess from piece movement to basic tactics.",
      price: "Rs 5000",
      duration: "1 month",
      features: ["Basic rules and notation", "Opening principles", "Elementary tactics", "Endgame basics"],
    },
    {
      icon: Target,
      title: "Intermediate Strategy",
      description: "Develop your positional understanding and tactical awareness.",
      price: "Rs 15000",
      duration: "3 months",
      features: ["Positional concepts", "Advanced tactics", "Pawn structures", "Middlegame planning"],
    },
    {
      icon: Trophy,
      title: "Advanced Mastery",
      description: "Master complex strategies and compete at tournament level.",
      price: "Rs 30000",
      duration: "6 months",
      features: ["Deep strategy", "Complex endgames", "Opening theory", "Tournament preparation"],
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
          <h2 className="text-5xl font-extrabold uppercase text-yellow-400 mb-4 tracking-widest">
            Featured Courses
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto font-semibold">
            Choose the perfect course to elevate your chess game to the next level
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {courses.map((course, index) => {
            const Icon = course.icon
            return (
              <Card
                key={index}
                className="bg-gray-900 bg-opacity-70 backdrop-blur-lg border border-yellow-400 rounded-lg shadow-lg hover:bg-gray-800 transition-colors duration-300 relative z-10"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-5 p-4 bg-yellow-400/20 rounded-full w-fit">
                    <Icon className="h-10 w-10 text-yellow-400" />
                  </div>
                  <CardTitle className="text-2xl text-yellow-400 font-bold">{course.title}</CardTitle>
                  <CardDescription className="text-white/70">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex justify-between items-center">
                    <span className="text-3xl font-extrabold text-yellow-400">{course.price}</span>
                    <span className="text-white/60 uppercase tracking-wide">{course.duration}</span>
                  </div>
                  <ul className="space-y-3">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="text-white/80 flex items-center">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full mr-4" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold uppercase px-10 py-3 rounded-xl shadow-lg"
                    asChild
                  >
                    <Link href="/courses">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
