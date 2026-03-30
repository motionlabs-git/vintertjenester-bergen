"use client";

import Link from "next/link";
import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";
import { services } from "@/lib/data/services";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#D4CFC6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-serif font-bold text-[#1A1A1A] text-base tracking-tight">
              Vintertjenester Bergen
            </span>
            <span className="text-[#6B6B6B] text-xs">av Plenklipperen</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            <div className="relative group">
              <button className="text-[#1A1A1A] hover:text-[#1C3A5F] text-sm transition-colors flex items-center gap-1">
                Tjenester
                <span className="text-xs opacity-60">▾</span>
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-[#D4CFC6] rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/tjenester/${s.slug}`}
                    className="block px-4 py-2.5 text-sm text-[#6B6B6B] hover:text-[#1C3A5F] hover:bg-[#F5F0E8] first:rounded-t-lg last:rounded-b-lg transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/om-oss" className="text-[#1A1A1A] hover:text-[#1C3A5F] text-sm transition-colors">
              Om oss
            </Link>
            <Link href="/kontakt-oss" className="text-[#1A1A1A] hover:text-[#1C3A5F] text-sm transition-colors">
              Kontakt
            </Link>
          </nav>

          {/* Phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${siteConfig.phonePlain}`}
              className="flex items-center gap-1.5 text-[#1C3A5F] hover:text-[#2A4D7A] text-sm font-semibold transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              {siteConfig.phone}
            </a>
            <Link
              href="/kontakt-oss"
              className="bg-[#1C3A5F] hover:bg-[#2A4D7A] text-white text-sm font-semibold px-4 py-2 rounded transition-colors"
            >
              Kontakt oss
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[#1A1A1A] hover:text-[#1C3A5F] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#D4CFC6]">
          <div className="px-4 py-4 space-y-1">
            <p className="text-xs font-semibold text-[#6B6B6B] uppercase tracking-wider px-3 py-2">
              Tjenester
            </p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/tjenester/${s.slug}`}
                className="block px-3 py-2 text-sm text-[#1A1A1A] hover:text-[#1C3A5F] hover:bg-[#F5F0E8] rounded transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {s.shortTitle}
              </Link>
            ))}
            <div className="border-t border-[#D4CFC6] pt-3 mt-3 space-y-1">
              <Link
                href="/om-oss"
                className="block px-3 py-2 text-sm text-[#1A1A1A] hover:text-[#1C3A5F] hover:bg-[#F5F0E8] rounded transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Om oss
              </Link>
              <Link
                href="/kontakt-oss"
                className="block px-3 py-2 text-sm text-[#1A1A1A] hover:text-[#1C3A5F] hover:bg-[#F5F0E8] rounded transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Kontakt
              </Link>
            </div>
            <div className="border-t border-[#D4CFC6] pt-3 mt-3">
              <a
                href={`tel:${siteConfig.phonePlain}`}
                className="flex items-center gap-2 px-3 py-2 text-[#1C3A5F] font-semibold text-sm"
              >
                <Phone className="h-4 w-4" />
                Ring {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
