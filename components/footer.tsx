import Link from "next/link";
import { Crown, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        {/* Logo and Description */}
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center space-x-3 mb-4">
            <Crown className="h-8 w-8 text-yellow-400" />
            <span className="text-xl font-bold">Andhra Chess Academy</span>
          </Link>
          <p className="text-white/70 max-w-md mb-6">
            Expert chess training for all levels. Master the Game of Kings with
            our comprehensive courses and personalized instruction.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="text-white/70 hover:text-yellow-400 transition">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-white/70 hover:text-yellow-400 transition">
              <Twitter className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-white/70 hover:text-yellow-400 transition">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-white/70 hover:text-yellow-400 transition">
              <Youtube className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3">
            {["About Us", "Courses", "Gallery", "Book a demo"].map((label) => (
              <li key={label}>
                <Link
                  href={`/${label.toLowerCase().replace(/\s+/g, "")}`}
                  className="text-white/70 hover:text-yellow-400 transition"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <address className="not-italic space-y-2 text-white/70">
            <div>H No 6, 1-360/2, near Bada Ganesh, Indira Nagar, Khairtabad, Hyderabad, Telangana 500004</div>
            <div>Phone: +91-7893517552</div>
            <div>Email: rajkumarchessmaster@gmail.com</div>
          </address>
        </div>
      </div>

      <div className="border-t border-white/20 mt-8 pt-6 text-center">
        <p className="text-white/60 text-sm">
          © 2025 Andhra Chess Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
