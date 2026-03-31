import type { Metadata } from "next";
import { CheckCircle, MapPin, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";
import CTAButton from "@/components/shared/CTAButton";

export const metadata: Metadata = {
  title: "Om Vintertjenester Bergen – Plenklipperen AS",
  description:
    "Vintertjenester Bergen er en del av Plenklipperen AS. Vi tilbyr profesjonell snørydding, brøyting og salting i Bergen og omegn.",
};

const values = [
  {
    title: "Pålitelighet",
    description:
      "Vi overvåker værvarselet og er ute med maskinene våre så fort det trengs. Du kan alltid stole på oss.",
  },
  {
    title: "Profesjonalitet",
    description:
      "Moderne utstyr, erfarne fagfolk og dokumenterte rutiner sikrer høy kvalitet på alle oppdrag.",
  },
  {
    title: "Lokalkunnskap",
    description:
      "Vi kjenner Bergens topografi og vinterforhold – og vet hva som kreves for å holde uteområdene dine trygge.",
  },
  {
    title: "Fleksibilitet",
    description:
      "Vi tilpasser oss dine behov – enten det er enkeltoppdrag, faste avtaler eller spesialtilpasninger.",
  },
];

export default function OmOssPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-4">
              Om oss
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] leading-tight mb-5">
              Vintertjenester Bergen –{" "}
              <span className="text-[#1C3A5F]">av Plenklipperen</span>
            </h1>
            <p className="text-[#6B6B6B] text-lg leading-relaxed">
              Vi er et Bergen-basert firma med lang erfaring innen
              vintervedlikehold. Gjennom Plenklipperen AS tilbyr vi profesjonell
              vinterdrift for private og bedrifter i hele Bergen.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-6">
                Vår historie
              </h2>
              <div className="space-y-4 text-[#6B6B6B] text-sm leading-relaxed">
                <p>
                  Vintertjenester Bergen er vinterdriftsavdelingen til
                  Plenklipperen AS – et etablert Bergen-selskap med lang erfaring
                  innen utendørs drift og vedlikehold.
                </p>
                <p>
                  Vi startet med å hjelpe private kunder med snørydding og
                  brøyting, og har vokst til å betjene borettslag, bedrifter og
                  offentlige virksomheter i hele Bergen. Vår styrke er
                  kombinasjonen av lokalkunnskap, moderne utstyr og et dedikert
                  team som er tilgjengelig 24/7.
                </p>
                <p>
                  Bergen er en by med krevende vintervær. Det stiller høye krav
                  til de som driver med vintervedlikehold. Vi har investert i
                  riktig utstyr og bygget opp rutiner som sikrer at vi alltid
                  leverer det vi lover – uansett vær.
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-6">
                Våre verdier
              </h2>
              <div className="space-y-3">
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="flex gap-4 p-4 rounded-lg bg-[#F5F0E8] border border-[#D4CFC6]"
                  >
                    <CheckCircle className="h-4 w-4 text-[#1C3A5F] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-[#1A1A1A] font-semibold text-sm mb-1">
                        {value.title}
                      </h3>
                      <p className="text-[#6B6B6B] text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="py-16 bg-[#EDEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-3">
              Tjenesteområde
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#1A1A1A]">
              Vi dekker alle bydeler i Bergen
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {siteConfig.serviceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 p-3 rounded-lg bg-white border border-[#D4CFC6] justify-center"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1C3A5F] shrink-0" />
                <span className="text-[#1A1A1A] text-sm">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1C3A5F]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Klar til å samarbeide?
          </h2>
          <p className="text-[#D6EAF8]/80 mb-8">
            Ta kontakt for et uforpliktende tilbud på vintervedlikehold i Bergen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <CTAButton href="/kontakt-oss" variant="white" size="lg">
              Kontakt oss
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
    </>
  );
}
