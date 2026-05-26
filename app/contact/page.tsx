"use client";

import type React from "react";
import { useState } from "react";
import emailjs from "@emailjs/browser"; // Make sure to run: npm install @emailjs/browser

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
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Send
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // FIXED CREDENTIALS
    const SERVICE_ID = "service_277ip99"; 
    const TEMPLATE_ID = "template_s9g6lti";
    const PUBLIC_KEY = "TSfE8gYMWCMjb7G4h";

    // PROTECTING YOUR FIXED STRUCTURE:
    // Bundling Site Source into the message body
    const customizedMessage = `
SOURCE: Rajkumar Chess Academy
SUBJECT: ${formData.subject}
------------------------------------------
MESSAGE:
${formData.message}
    `;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject || "New Academy Inquiry",
      message: customizedMessage,
    };

    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      
      if (result.status === 200) {
        setSubmitStatus({
          type: "success",
          message: "Message sent successfully! We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus({
        type: "error",
        message: "Failed to send message. Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-16 px-4 sm:px-6 lg:px-8 chess-pattern">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tighter uppercase italic">
            Contact <span className="text-yellow-400">Us</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Get in touch with our team. We're here to answer your questions and
            help you start your chess journey.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-6 uppercase tracking-tight">Reach the Master</h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Whether you're a beginner looking to learn the basics or an
              experienced player seeking to improve, we're here to help. Reach
              out to us using any of the methods below.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="p-3 bg-yellow-400/20 rounded-lg group-hover:scale-110 transition-transform">
                  <MapPin className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1 uppercase text-xs tracking-widest text-yellow-400/60">Address</h3>
                  <p className="text-white/80 leading-snug">
                    H No 6, 1-360/2, near Bada Ganesh,<br/> Indira Nagar, Khairtabad,<br/> Hyderabad, Telangana 500004
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="p-3 bg-yellow-400/20 rounded-lg group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1 uppercase text-xs tracking-widest text-yellow-400/60">Phone</h3>
                  <p className="text-white/80">+91-7893517552</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="p-3 bg-yellow-400/20 rounded-lg group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1 uppercase text-xs tracking-widest text-yellow-400/60">Email</h3>
                  <p className="text-white/80 break-all">rajkumarchessmaster@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="p-3 bg-yellow-400/20 rounded-lg group-hover:scale-110 transition-transform">
                  <Clock className="h-6 w-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1 uppercase text-xs tracking-widest text-yellow-400/60">Operating Hours</h3>
                  <div className="text-white/80 space-y-1 text-sm">
                    <p>Monday - Friday: 9:00 AM - 9:00 PM</p>
                    <p>Saturday: 10:00 AM - 6:00 PM</p>
                    <p>Sunday: 12:00 PM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <Card className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="h-1 bg-yellow-400 w-full" />
              <CardHeader className="pt-8">
                <CardTitle className="text-2xl text-white font-black uppercase italic">Send a Message</CardTitle>
                <CardDescription className="text-white/60">
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-10">
                {submitStatus && (
                  <div
                    className={`mb-6 p-4 rounded-xl flex items-center gap-3 animate-in fade-in zoom-in duration-300 ${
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
                    <span className="text-sm font-medium">{submitStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white/60 font-bold uppercase text-[10px] tracking-widest ml-1">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/10 text-white placeholder:text-white/20 h-12 rounded-xl focus:border-yellow-400"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white/60 font-bold uppercase text-[10px] tracking-widest ml-1">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/10 text-white placeholder:text-white/20 h-12 rounded-xl focus:border-yellow-400"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-white/60 font-bold uppercase text-[10px] tracking-widest ml-1">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        disabled={isSubmitting}
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/10 text-white placeholder:text-white/20 h-12 rounded-xl focus:border-yellow-400"
                        placeholder="+91"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-white/60 font-bold uppercase text-[10px] tracking-widest ml-1">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        disabled={isSubmitting}
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="bg-white/10 border-white/10 text-white placeholder:text-white/20 h-12 rounded-xl focus:border-yellow-400"
                        placeholder="e.g. Enrollment"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white/60 font-bold uppercase text-[10px] tracking-widest ml-1">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-white/10 border-white/10 text-white placeholder:text-white/20 rounded-2xl focus:border-yellow-400 resize-none p-4"
                      placeholder="Tell us how we can help you..."
                      rows={5}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-yellow-400 text-black hover:bg-yellow-500 h-14 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-yellow-400/10"
                  >
                    {isSubmitting ? (
                        <span className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                        </span>
                    ) : (
                        <span className="flex items-center gap-2">
                            Send Message <Send className="w-4 h-4" />
                        </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4 uppercase italic">Find Our Campus</h2>
          <p className="text-white/60 mb-10 font-medium">
            Visit our academy for in-person lessons and tournament events
          </p>
          <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.598245413278!2d78.4601046150832!3d17.41460998806697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb974c00000001%3A0x1234567890abcdef!2sIndira%20Nagar%2C%20Khairtabad%2C%20Hyderabad%2C%20Telangana%20500004%2C%20India!5e0!3m2!1sen!2sus!4v1698765432100!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Academy Location Map"
            ></iframe>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
