"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

export function HeroSection() {
  const neon = "#FDFD96"; // Light yellow for use if needed
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!iconRefs.current) return;
    iconRefs.current.forEach((el, i) => {
      if (!el) return;
      el.animate(
        [
          { transform: "translateY(0px)" },
          { transform: "translateY(-10px)" },
          { transform: "translateY(0px)" },
        ],
        {
          duration: 5000 + i * 600,
          iterations: Infinity,
          easing: "ease-in-out",
          direction: "alternate",
          delay: i * 400,
        }
      );
    });
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col text-white overflow-hidden"
      style={{
        backgroundColor: "#000",
        backgroundImage: `
          radial-gradient(
            ellipse at 30% 90%,
            rgba(255, 244, 89, 0.28) 0%,
            rgba(0,0,0,0.88) 70%,
            #000 95%
          )
        `,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Brighter blurred light sources */}
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-yellow-300 opacity-[0.13] blur-3xl lg:blur-md" />
      <div className="absolute top-0 right-[-80px] w-72 h-72 rounded-full bg-yellow-400 opacity-[0.09] blur-3xl lg:blur-md" />

      {/* Main content */}
      <div className="relative flex-1 flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-20 gap-10">
        {/* Left: Text */}
        <div className="flex-1 max-w-[650px] py-0 sm:py-8 text-center lg:text-left z-10">
          <h1
            className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-4xl leading-tight mb-5 drop-shadow-lg"
            style={{ textShadow: "0 4px 10px rgba(0,0,0,0.4)" }}
          >
            Join Andhra Chess Academy
          </h1>
          <p className="mb-8 sm:mb-10 text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed tracking-wide">
            Whether online or over the board, become a master.
            <br className="hidden sm:block" />
            Turn your brilliant moves into real tournaments.
            <br className="hidden sm:block" />
            Climb the leaderboards, join tournaments, and win every step!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <Button
              className="bg-gradient-to-r from-yellow-400 to-yellow-300 hover:from-yellow-400 hover:to-yellow-200 text-gray-900 px-7 sm:px-9 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg border-0 transition-all duration-300 transform hover:-translate-y-1"
              asChild
            >
              <a href="https://us05web.zoom.us/j/9864646481?pwd=VMOMd9YgVPufDJVxMa5mE01HudfUKJ.1s" target="_blank" tabIndex={0}>ZOOM</a>
            </Button>
            <Button
              className="bg-gradient-to-r from-yellow-400 to-yellow-300 hover:from-yellow-400 hover:to-yellow-200 text-gray-900 px-7 sm:px-9 py-3 sm:py-4 rounded-full border-0 font-bold text-base sm:text-lg shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              asChild
            >
              <a href="https://meet.google.com/env-aatc-ivt" target="_blank" tabIndex={0}>G-Meet</a>
            </Button>
            <Button
              className="bg-gradient-to-r from-yellow-400 to-yellow-300 hover:from-yellow-400 hover:to-yellow-200 text-gray-900 px-7 sm:px-9 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-lg border-0 transition-all duration-300 transform hover:-translate-y-1"
              asChild
            >
              <a href="https://coaching.telanganachessacademy.com/app" target="_blank" tabIndex={0}>Online Coaching </a>
            </Button>
          </div>
        </div>

        {/* Right: Video and Chess Icons */}
        <div className="flex-1 flex items-center justify-center relative w-full max-w-[550px] mx-auto mt-[-30px] sm:mt-0 z-10">
          {/* Video */}
          <div className="relative w-full max-w-[500px] sm:max-w-[550px] p-2 bg-gray-900 rounded-2xl shadow-2xl ring-2 ring-gray-800">
            <video
              className="rounded-xl w-full"
              autoPlay
              muted
              loop
              playsInline
              src="/hero-vid.mp4"
            >
              Your browser does not support the video tag.
            </video>
            {/* Play button overlay */}
            
          </div>

          {/* Animated chess icons */}
          <span
            ref={(el) => (iconRefs.current[0] = el)}
            className="absolute -top-10 left-1/2 -translate-x-1/2 text-5xl sm:text-6xl text-yellow-200 opacity-90 drop-shadow-xl z-30 select-none cursor-default font-serif"
            aria-hidden="true"
            style={{ textShadow: "0 0 16px #ffd600" }}
          >
            &#9812;
          </span>
          <span
            ref={(el) => (iconRefs.current[1] = el)}
            className="absolute bottom-4 right-8 text-4xl sm:text-5xl text-yellow-400 opacity-85 drop-shadow-lg z-30 select-none cursor-default font-serif"
            aria-hidden="true"
            style={{ textShadow: "0 0 10px #ffd600" }}
          >
            &#9822;
          </span>
        </div>
      </div>
    </section>
  );
}
