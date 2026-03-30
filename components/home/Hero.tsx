import { Phone, ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";
import CTAButton from "@/components/shared/CTAButton";

export default function Hero() {
  return (
    <section className="bg-[#F5F0E8] pt-16 min-h-[calc(100vh-64px)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left – text */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-4">
              Vintervedlikehold i Bergen
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A1A] leading-tight mb-6">
              Profesjonell
              <br />
              vintervedlikehold
              <br />
              i{" "}
              <span className="text-[#1C3A5F]">Bergen.</span>
            </h1>
            <p className="text-[#6B6B6B] text-lg leading-relaxed mb-8 max-w-lg">
              Vi sikrer trygge uteområder for private og bedrifter i Bergen –
              hele vinteren. Rask respons, pålitelig service og faste
              vinteravtaler.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <CTAButton href="/kontakt-oss" variant="primary" size="lg">
                Få gratis tilbud
                <ArrowRight className="h-4 w-4" />
              </CTAButton>
              <CTAButton
                href={`tel:${siteConfig.phonePlain}`}
                variant="outline"
                size="lg"
                external
              >
                <Phone className="h-4 w-4" />
                Ring {siteConfig.phone}
              </CTAButton>
            </div>
          </div>

          {/* Right – image */}
          <div className="relative">
            <div className="aspect-4/3 rounded-xl overflow-hidden border border-[#D4CFC6]">
              <img
                src="/images/hero-bg.jpg"
                alt="Snørydding og vintervedlikehold i Bergen"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Small floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white border border-[#D4CFC6] rounded-lg px-4 py-3 shadow-sm hidden sm:block">
              <p className="text-xs text-[#6B6B6B]">Beredskap</p>
              <p className="text-[#1C3A5F] font-bold text-sm">24/7 hele vinteren</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-14">
          <a
            href="#tjenester"
            className="flex flex-col items-center gap-1.5 text-[#6B6B6B] hover:text-[#1C3A5F] transition-colors"
            aria-label="Scroll ned"
          >
            <span className="text-xs uppercase tracking-widest">Se tjenester</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
