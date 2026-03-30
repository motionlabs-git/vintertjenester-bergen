import SectionHeading from "@/components/shared/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Ta kontakt",
    description:
      "Ring oss på 48 414 414, send en e-post, eller fyll ut kontaktskjemaet. Vi svarer raskt og gir deg et uforpliktende tilbud.",
  },
  {
    number: "02",
    title: "Vi lager en tilpasset vinteravtale",
    description:
      "Basert på dine behov og areal setter vi opp en avtale som passer – enten det er enkeltoppdrag eller en fast sesongavtale.",
  },
  {
    number: "03",
    title: "Du kan slappe av",
    description:
      "Vi overvåker værvarselet og tar hånd om alt. Du slipper å bekymre deg for snø og is gjennom hele vinteren.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionHeading
            eyebrow="Slik fungerer det"
            title="Enkelt å komme i gang"
            centered
            description="Tre enkle steg til en bekymringsfri vinter i Bergen."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connecting line between steps */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-[calc(50%+2rem)] right-[-calc(50%-2rem)] h-px bg-[#D4CFC6]" />
              )}
              <div className="font-serif text-5xl font-bold text-[#D6EAF8] mb-4 leading-none">
                {step.number}
              </div>
              <div className="w-12 h-0.5 bg-[#1C3A5F] mb-4" />
              <h3 className="font-serif text-[#1A1A1A] font-bold text-xl mb-3">
                {step.title}
              </h3>
              <p className="text-[#6B6B6B] text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
