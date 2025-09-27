"use client"

import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

export function ChessMoveOfTheDay() {
  const faqs = [
    {
      question: "What skill level is required to join the academy?",
      answer: "Our programs are designed for all skill levels, from complete beginners to advanced players.",
    },
    {
      question: "Do you offer private coaching sessions?",
      answer: "Yes, private coaching is available and can be tailored to your individual goals.",
    },
    {
      question: "How often are classes held?",
      answer: "We offer multiple classes each week to accommodate different schedules and time zones.",
    },
    {
      question: "Are there online classes available?",
      answer: "Absolutely, we provide both in-person and live online classes for flexible learning.",
    },
    {
      question: "What materials do I need to start learning chess?",
      answer: "A chessboard and a basic understanding of rules are helpful, but not required. We provide resources for beginners.",
    },
    {
      question: "Can I participate in tournaments through the academy?",
      answer: "Yes, we regularly organize and participate in local and national chess tournaments for our students.",
    },
  ]

  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index)
  }

  return (
    <section
      className="relative py-20 px-6 sm:px-8 lg:px-10 bg-gradient-to-b from-black via-gray-900 to-black text-white min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Decorative chess pieces pattern */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-full opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="15" fill="#fbbf24" />
          <circle cx="150" cy="150" r="15" fill="#fbbf24" />
          <circle cx="250" cy="250" r="15" fill="#fbbf24" />
          <circle cx="350" cy="350" r="15" fill="#fbbf24" />
          <circle cx="350" cy="50" r="15" fill="#fbbf24" />
          <circle cx="50" cy="350" r="15" fill="#fbbf24" />
          <rect x="100" y="100" width="30" height="65" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <rect x="200" y="200" width="30" height="65" fill="none" stroke="#fbbf24" strokeWidth="2" />
          <rect x="300" y="300" width="30" height="65" fill="none" stroke="#fbbf24" strokeWidth="2" />
        </svg>
      </div>

      {/* Gradient circles in each corner */}
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-yellow-400 opacity-20 blur-[100px] top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-purple-400 opacity-15 blur-[80px] top-0 right-0 translate-x-1/2 -translate-y-1/2" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-green-400 opacity-15 blur-[80px] bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
      <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-orange-400 opacity-15 blur-[80px] bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-4xl mx-auto rounded-3xl shadow-2xl backdrop-blur-md bg-black bg-opacity-60 z-10 p-10">
        <h3 className="text-4xl font-extrabold mb-10 text-yellow-400 uppercase tracking-wide text-center">
          Frequently Asked Questions
        </h3>
        <div className="space-y-6">
          {faqs.map(({ question, answer }, i) => {
            const isOpen = openFAQIndex === i
            return (
              <div
                key={i}
                className={`bg-yellow-900 bg-opacity-10 border border-yellow-400 rounded-xl overflow-hidden shadow-lg transition-all duration-300 ease-in-out ${
                  isOpen ? "max-h-screen p-5" : "max-h-[70px] p-5"
                }`}
              >
                <button
                  className="w-full flex justify-between items-center text-white text-left text-xl font-semibold focus:outline-none"
                  onClick={() => toggleFAQ(i)}
                  aria-expanded={isOpen}
                >
                  <span>{question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-7 h-7 text-yellow-400" />
                  ) : (
                    <ChevronDown className="w-7 h-7 text-yellow-400" />
                  )}
                </button>
                {isOpen && <p className="mt-4 text-white/90 text-lg">{answer}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
