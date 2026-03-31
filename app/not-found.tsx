import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";
import { services } from "@/lib/data/services";

export default function NotFound() {
  return (
    <section className="min-h-[calc(100vh-64px)] bg-[#F5F0E8] flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-xl">
          <p className="font-serif text-8xl font-bold text-[#1C3A5F] leading-none mb-4">
            404
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-4">
            Side ikke funnet
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] mb-4">
            Denne siden finnes ikke
          </h1>
          <p className="text-[#6B6B6B] text-base leading-relaxed mb-8">
            Siden du leter etter eksisterer ikke eller har blitt flyttet. Gå
            tilbake til forsiden eller finn tjenesten du trenger nedenfor.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#1C3A5F] hover:bg-[#2A4D7A] text-white font-semibold px-6 py-3 rounded text-sm transition-colors"
            >
              Til forsiden
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${siteConfig.phonePlain}`}
              className="inline-flex items-center gap-2 border border-[#1C3A5F] text-[#1C3A5F] hover:bg-[#1C3A5F] hover:text-white font-semibold px-6 py-3 rounded text-sm transition-colors"
            >
              <Phone className="h-4 w-4" />
              Ring {siteConfig.phone}
            </a>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B6B6B] mb-4">
            Våre tjenester
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/tjenester/${s.slug}`}
                className="group flex items-center justify-between p-3 bg-white border border-[#D4CFC6] hover:border-[#1C3A5F]/30 rounded-lg text-sm transition-all"
              >
                <span className="text-[#1A1A1A] group-hover:text-[#1C3A5F] font-medium transition-colors">
                  {s.shortTitle}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#1C3A5F] opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
