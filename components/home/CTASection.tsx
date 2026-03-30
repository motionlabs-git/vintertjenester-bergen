import { Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";
import CTAButton from "@/components/shared/CTAButton";

export default function CTASection() {
  return (
    <section className="py-20 bg-[#1C3A5F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#D6EAF8]/80 text-xs font-semibold uppercase tracking-[0.2em] mb-5">
          Kontakt oss i dag
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
          Klar for en tryggere vinter i Bergen?
        </h2>
        <p className="text-[#D6EAF8]/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Ta kontakt for et uforpliktende tilbud. Vi hjelper deg med å finne den
          beste løsningen for ditt vintervedlikehold i Bergen.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <CTAButton href="/kontakt-oss" variant="white" size="lg">
            Få gratis tilbud
            <ArrowRight className="h-4 w-4" />
          </CTAButton>
          <CTAButton
            href={`tel:${siteConfig.phonePlain}`}
            variant="outline"
            size="lg"
            external
            className="border-white/40! text-white! hover:bg-white/10!"
          >
            <Phone className="h-4 w-4" />
            Ring {siteConfig.phone}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
