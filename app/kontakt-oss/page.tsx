import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";

export const metadata: Metadata = {
  title: "Kontakt oss",
  description:
    "Ta kontakt med Vintertjenester Bergen for et uforpliktende tilbud på snørydding, brøyting og salting i Bergen. Ring 48 414 414.",
};

export default function KontaktOssPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-4">
              Kontakt oss
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] leading-tight mb-5">
              La oss hjelpe deg med{" "}
              <span className="text-[#1C3A5F]">vintervedlikehold</span>
            </h1>
            <p className="text-[#6B6B6B] text-lg leading-relaxed">
              Fyll ut skjemaet nedenfor eller ring oss direkte. Vi svarer raskt
              og gir deg et uforpliktende tilbud.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-[#F5F0E8] border border-[#D4CFC6] rounded-xl p-8">
                <h2 className="font-serif text-xl font-bold text-[#1A1A1A] mb-6">
                  Send oss en melding
                </h2>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                        Navn *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full bg-white border border-[#D4CFC6] rounded-lg px-4 py-2.5 text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#1C3A5F] focus:ring-1 focus:ring-[#1C3A5F] transition-colors text-sm"
                        placeholder="Ditt navn"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                        Telefon
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full bg-white border border-[#D4CFC6] rounded-lg px-4 py-2.5 text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#1C3A5F] focus:ring-1 focus:ring-[#1C3A5F] transition-colors text-sm"
                        placeholder="Ditt telefonnummer"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                      E-post *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-white border border-[#D4CFC6] rounded-lg px-4 py-2.5 text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#1C3A5F] focus:ring-1 focus:ring-[#1C3A5F] transition-colors text-sm"
                      placeholder="din@epost.no"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                      Type tjeneste
                    </label>
                    <select
                      id="service"
                      name="service"
                      className="w-full bg-white border border-[#D4CFC6] rounded-lg px-4 py-2.5 text-[#1A1A1A] focus:outline-none focus:border-[#1C3A5F] focus:ring-1 focus:ring-[#1C3A5F] transition-colors text-sm"
                    >
                      <option value="">Velg tjeneste...</option>
                      <option value="snorydding">Snørydding</option>
                      <option value="broytning">Brøyting av parkeringsplass</option>
                      <option value="salting">Salting og strøing</option>
                      <option value="vinteravtale">Sesongbasert vinteravtale</option>
                      <option value="annet">Annet</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                      Melding *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full bg-white border border-[#D4CFC6] rounded-lg px-4 py-2.5 text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:border-[#1C3A5F] focus:ring-1 focus:ring-[#1C3A5F] transition-colors text-sm resize-none"
                      placeholder="Beskriv ditt behov – areal, type eiendom, ønsket tjeneste..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1C3A5F] hover:bg-[#2A4D7A] text-white font-semibold py-3 px-6 rounded-lg transition-colors text-sm"
                  >
                    Send melding
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1A1A1A] mb-5">
                  Kontaktinformasjon
                </h2>
                <ul className="space-y-3">
                  {[
                    {
                      href: `tel:${siteConfig.phonePlain}`,
                      icon: Phone,
                      label: "Telefon",
                      value: siteConfig.phone,
                    },
                    {
                      href: `mailto:${siteConfig.email}`,
                      icon: Mail,
                      label: "E-post",
                      value: siteConfig.email,
                    },
                    {
                      href: siteConfig.addressLink,
                      icon: MapPin,
                      label: "Adresse",
                      value: siteConfig.address,
                      external: true,
                    },
                  ].map(({ href, icon: Icon, label, value, external }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="flex items-start gap-4 p-4 rounded-lg bg-[#F5F0E8] border border-[#D4CFC6] hover:border-[#1C3A5F]/30 transition-colors group"
                      >
                        <div className="p-2 rounded-lg bg-[#D6EAF8]/50">
                          <Icon className="h-4 w-4 text-[#1C3A5F]" />
                        </div>
                        <div>
                          <p className="text-[#6B6B6B] text-xs mb-0.5">{label}</p>
                          <p className="text-[#1A1A1A] font-medium text-sm">{value}</p>
                        </div>
                      </a>
                    </li>
                  ))}
                  <li>
                    <div className="flex items-start gap-4 p-4 rounded-lg bg-[#F5F0E8] border border-[#D4CFC6]">
                      <div className="p-2 rounded-lg bg-[#D6EAF8]/50">
                        <Clock className="h-4 w-4 text-[#1C3A5F]" />
                      </div>
                      <div>
                        <p className="text-[#6B6B6B] text-xs mb-0.5">Tilgjengelighet</p>
                        <p className="text-[#1A1A1A] font-medium text-sm">24/7 beredskap</p>
                        <p className="text-[#6B6B6B] text-xs">Hele vintersesongen</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <p className="text-sm font-medium text-[#6B6B6B] mb-3">Følg oss</p>
                <div className="flex gap-3">
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5F0E8] border border-[#D4CFC6] hover:border-[#1C3A5F]/30 text-[#6B6B6B] hover:text-[#1C3A5F] text-sm transition-colors"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5F0E8] border border-[#D4CFC6] hover:border-[#1C3A5F]/30 text-[#6B6B6B] hover:text-[#1C3A5F] text-sm transition-colors"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
