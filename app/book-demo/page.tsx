"use client";

import type React from "react";
import { useState } from "react";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function BookDemoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferred_date: "",
    preferred_time: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate successful submission after delay
    setTimeout(() => {
      setSubmitStatus({
        type: "success",
        message:
          "Demo booking submitted successfully! We'll contact you within 24 hours to confirm your session.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        preferred_date: "",
        preferred_time: "",
        message: "",
      });

      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 chess-pattern">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Book a Free <span className="text-yellow-400">Demo</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Experience our teaching methodology with a complimentary 30-minute
            chess lesson. No commitment required.
          </p>
        </div>
      </section>

      {/* Demo Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">What You'll Get</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Your free demo lesson includes everything you need to get started
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Benefit
              icon={<Calendar className="h-8 w-8 text-yellow-400 mx-auto mb-4" />}
              title="Personalized Assessment"
              description="We'll evaluate your current skill level and identify areas for improvement"
            />
            <Benefit
              icon={<Clock className="h-8 w-8 text-yellow-400 mx-auto mb-4" />}
              title="Interactive Lesson"
              description="Experience our teaching methods with a hands-on chess lesson"
            />
            <Benefit
              icon={<CheckCircle className="h-8 w-8 text-yellow-400 mx-auto mb-4" />}
              title="Learning Plan"
              description="Receive a customized roadmap for your chess improvement journey"
            />
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
        <Card className="bg-black bg-opacity-50 backdrop-blur-sm border border-white/20">
          <CardHeader>
            <CardTitle className="text-2xl text-white text-center">
              Schedule Your Free Demo
            </CardTitle>
            <CardDescription className="text-white/70 text-center">
              Fill out the form below and we'll contact you to confirm your session
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitStatus && (
              <div
                className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
                  submitStatus.type === "success"
                    ? "bg-green-500/20 border border-green-500/30 text-green-400"
                    : "bg-red-500/20 border border-red-500/30 text-red-400"
                }`}
              >
                {submitStatus.type === "success" ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-white">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-white">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone" className="text-white">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91-7893517552"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferred_date" className="text-white">
                    Preferred Date
                  </Label>
                  <Input
                    id="preferred_date"
                    name="preferred_date"
                    type="date"
                    value={formData.preferred_date}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <Label htmlFor="preferred_time" className="text-white">
                    Preferred Time
                  </Label>
                  <select
                    id="preferred_time"
                    name="preferred_time"
                    value={formData.preferred_time}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((time) => (
                      <option
                        key={time}
                        value={time}
                        className="bg-[#003366] text-white"
                      >
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="text-white">
                  Additional Information
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your chess experience, goals, or any specific questions..."
                  rows={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-400 text-black hover:bg-yellow-500"
              >
                {isSubmitting ? "Submitting..." : "Book Free Demo"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </main>
  );
}

function Benefit({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      {icon}
      <h3 className="text-xl font-semibold text-white mt-3 mb-2">{title}</h3>
      <p className="text-white/70 max-w-xs mx-auto">{description}</p>
    </div>
  );
}

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];
