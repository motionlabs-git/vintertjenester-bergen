import { CheckCircle, Phone, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/data/siteConfig";
import { Service } from "@/lib/data/services";
import CTAButton from "@/components/shared/CTAButton";

interface ServicePageTemplateProps {
  service: Service;
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border border-[#D4CFC6] rounded-lg overflow-hidden">
      <summary className="flex items-center justify-between p-5 cursor-pointer text-[#1A1A1A] font-medium hover:bg-[#F5F0E8] transition-colors list-none">
        {question}
        <ChevronDown className="h-4 w-4 text-[#6B6B6B] group-open:hidden shrink-0 ml-4" />
        <ChevronUp className="h-4 w-4 text-[#1C3A5F] hidden group-open:block shrink-0 ml-4" />
      </summary>
      <div className="px-5 pb-5 text-[#6B6B6B] text-sm leading-relaxed border-t border-[#D4CFC6] pt-4">
        {answer}
      </div>
    </details>
  );
}

export default function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#6B6B6B] mb-8">
            <Link href="/" className="hover:text-[#1C3A5F] transition-colors">
              Hjem
            </Link>
            <span>/</span>
            <Link href="/#tjenester" className="hover:text-[#1C3A5F] transition-colors">
              Tjenester
            </Link>
            <span>/</span>
            <span className="text-[#1A1A1A]">{service.shortTitle}</span>
          </div>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-4">
              Tjenester i Bergen
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] leading-tight mb-6">
              {service.title.split("Bergen").map((part, i, arr) =>
                i < arr.length - 1 ? (
                  <span key={i}>
                    {part}
                    <span className="text-[#1C3A5F]">Bergen</span>
                  </span>
                ) : (
                  part
                )
              )}
            </h1>
            <p className="text-[#6B6B6B] text-lg leading-relaxed mb-8">
              {service.description}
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
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-4">
                  Om tjenesten
                </h2>
                <div className="text-[#6B6B6B] leading-relaxed space-y-4 text-sm">
                  {service.longDescription.split("\n\n").map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-6">
                  Ofte stilte spørsmål
                </h2>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <FaqItem
                      key={faq.question}
                      question={faq.question}
                      answer={faq.answer}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Included */}
              <div className="bg-[#F5F0E8] border border-[#D4CFC6] rounded-xl p-6">
                <h3 className="font-serif text-[#1A1A1A] font-bold text-lg mb-4">
                  Hva er inkludert
                </h3>
                <ul className="space-y-3">
                  {service.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-[#1C3A5F] shrink-0 mt-0.5" />
                      <span className="text-[#6B6B6B] text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact CTA */}
              <div className="bg-[#1C3A5F] rounded-xl p-6">
                <h3 className="font-serif text-white font-bold text-lg mb-2">
                  Interessert?
                </h3>
                <p className="text-[#D6EAF8]/80 text-sm mb-5">
                  Ta kontakt for et uforpliktende tilbud på{" "}
                  {service.shortTitle.toLowerCase()} i Bergen.
                </p>
                <CTAButton href="/kontakt-oss" variant="white" className="w-full justify-center">
                  Få tilbud
                  <ArrowRight className="h-4 w-4" />
                </CTAButton>
                <a
                  href={`tel:${siteConfig.phonePlain}`}
                  className="flex items-center justify-center gap-2 mt-3 text-[#D6EAF8]/70 hover:text-white text-sm transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Ring {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
