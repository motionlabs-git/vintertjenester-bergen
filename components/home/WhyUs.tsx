"use client";

import { CheckCircle } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";

const blocks = [
  {
    eyebrow: "Pålitelighet",
    title: "Pålitelig og alltid ",
    highlight: "tilgjengelig",
    description:
      "Med oss vet du alltid at vintervedlikeholdet er i trygge hender. Vi overvåker værvarselet og rykker ut før du trenger å tenke på det.",
    points: [
      "24/7 beredskap gjennom hele vinteren",
      "Garantert responstid i vinteravtaler",
      "Proaktiv værovervåking",
      "Direkte kontaktperson hos oss",
    ],
    image: "/images/why-us-1.jpg",
    imageAlt: "Profesjonell snørydding i Bergen",
    reverse: false,
  },
  {
    eyebrow: "Lokalkunnskap",
    title: "Lokalkunnskap om ",
    highlight: "Bergen",
    description:
      "Bergen har sitt eget særegne vintervær med mye nedbør og temperatursvingninger. Vi kjenner forholdene og vet hva som kreves for å holde uteområdene dine trygge.",
    points: [
      "Kjenner Bergens topografi og vinterforhold",
      "Erfaring med Vestlandets klima",
      "Lokalt forankret selskap",
      "Dekker alle bydeler i Bergen",
    ],
    image: "/images/why-us-2.jpg",
    imageAlt: "Brøyting i Bergen",
    reverse: true,
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-[#EDEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {blocks.map((block) => (
          <div
            key={block.title}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              block.reverse ? "lg:[direction:rtl] *:[direction:ltr]" : ""
            }`}
          >
            {/* Text */}
            <div>
              <SectionHeading
                eyebrow={block.eyebrow}
                title={block.title}
                highlight={block.highlight}
                description={block.description}
              />
              <ul className="mt-6 space-y-3">
                {block.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-[#1C3A5F] shrink-0" />
                    <span className="text-[#6B6B6B] text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image */}
            <div className="aspect-4/3 rounded-xl overflow-hidden border border-[#D4CFC6] bg-[#EDEAE0]">
              <img
                src={block.image}
                alt={block.imageAlt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
