"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface NavItem {
  name: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: { name: string; href: string }[];
}

export function Navigation() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    {
      name: "About",
      href: "/about",
      hasDropdown: true,
      dropdownItems: [
        { name: "Our Story", href: "/about/#story" },
        { name: "Our Mission", href: "/about/#mission" },
        { name: "Achievements", href: "/about/#achievements" },
      ],
    },
    { name: "Courses", href: "/courses" },
    // { name: "Our Coaches", href: "/coaches" },
    { name: "Online Coaching", href: "https://coaching.telanganachessacademy.com/" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    // { name: "Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-black shadow-md fixed w-full z-20">
      {/* Top Section: Logo + Academy + Contact */}
      <div className="flex flex-col lg:flex-row justify-between items-center px-4 md:px-60 py-3">
        <div className="flex items-center w-full lg:w-auto">
          {/* Logo and Title (Centered) */}
          <div className="flex flex-1 justify-center lg:justify-start">
            <Link href="/" className="flex items-center space-x-1.5 md:space-x-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src="/logo.webp"
                  alt="Andhra Chess Academy Logo"
                  width={55}
                  height={55}
                />
              </div>
              <span className="text-white text-base md:text-xl font-semibold tracking-tight whitespace-nowrap">
                Andhra Chess Academy
              </span>
            </Link>
          </div>
          {/* Mobile Menu Toggle (Right-aligned) */}
          <div className="lg:hidden flex items-center">
            <button
              className="p-1 text-white hover:text-yellow-400"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-2 lg:mt-0 text-xs md:text-sm text-white flex flex-col lg:flex-row lg:space-x-2 text-center lg:text-right">
          <span>WhatsApp/Call: +91 78935 17552</span>
          <span className="lg:block hidden">|</span>
          <span>Email: rajkumarchessmaster@gmail.com</span>
        </div>
      </div>

      {/* Navbar Menu */}
      <nav className="bg-black border-t border-yellow-400 px-4 md:px-6 py-3">
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center justify-center space-x-3 xl:space-x-10">
          {navItems.map((item) =>
            item.hasDropdown ? (
              <div key={item.name} className="relative group">
                <button
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="flex items-center space-x-1 text-white hover:text-yellow-400 font-medium py-1 px-1.5 text-md whitespace-nowrap"
                  aria-expanded={isAboutOpen}
                  aria-haspopup="true"
                >
                  <span>{item.name}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {isAboutOpen && (
                  <div className="absolute top-full left-0 mt-1 w-40 bg-black text-white rounded shadow-lg border border-yellow-400 z-10">
                    {item.dropdownItems?.map((dropItem) => (
                      <Link
                        key={dropItem.name}
                        href={dropItem.href}
                        className="block px-3 py-1.5 text-md hover:bg-yellow-400 hover:text-black whitespace-nowrap"
                        onClick={() => setIsAboutOpen(false)}
                      >
                        {dropItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : item.name === "Online Coaching" ? (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-black font-medium py-1 px-1.5 text-md rounded hover:bg-yellow-400 whitespace-nowrap"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-black font-medium py-1 px-1.5 text-md rounded hover:bg-yellow-400 whitespace-nowrap"
              >
                {item.name}
              </Link>
            )
          )}
          {/* Book a Demo Button */}
          <Link
            href="/book-demo"
            className="ml-6 bg-yellow-400 text-black font-bold px-6 py-2 rounded-3xl shadow-lg uppercase transition-all duration-300 hover:bg-yellow-300"
          >
            Book a Demo
          </Link>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 space-y-2 text-white">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div key={item.name}>
                  <button
                    onClick={() => setIsAboutOpen(!isAboutOpen)}
                    className="flex items-center justify-between w-full hover:text-yellow-400 py-1.5 text-sm"
                    aria-expanded={isAboutOpen}
                    aria-haspopup="true"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {isAboutOpen && (
                    <div className="ml-3 mt-1 space-y-1 bg-black border border-yellow-400 rounded">
                      {item.dropdownItems?.map((dropItem) => (
                        <Link
                          key={dropItem.name}
                          href={dropItem.href}
                          className="block text-white hover:bg-yellow-400 hover:text-black py-1.5 text-sm px-3 rounded"
                          onClick={() => {
                            setIsAboutOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : item.name === "Online Coaching" ? (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-400 py-1.5 text-sm block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="hover:text-yellow-400 py-1.5 text-sm block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            )}
            {/* Book a Demo Button Mobile */}
            <Link
              href="/book-demo"
              className="w-full mt-3 block bg-yellow-400 text-black font-bold py-2 rounded-3xl text-center uppercase shadow-lg hover:bg-yellow-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book a Demo
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
