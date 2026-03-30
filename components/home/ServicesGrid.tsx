import Link from "next/link";
import {
  Shovel,
  Truck,
  Sprout,
  Snowflake,
  FileText,
  Car,
  ArrowRight,
} from "lucide-react";
import { services } from "@/lib/data/services";
import SectionHeading from "@/components/shared/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shovel,
  Truck,
  Sprout,
  Snowflake,
  FileText,
  Car,
};

const extraServices = [
  {
    slug: null,
    shortTitle: "Snømåking",
    icon: "Snowflake",
    description:
      "Manuell fjerning av snø fra trappetrinn, inngangspartier og trange arealer der maskiner ikke kommer til.",
  },
  {
    slug: null,
    shortTitle: "Parkeringsvedlikehold",
    icon: "Car",
    description:
      "Helhetlig vedlikehold av parkeringsplasser gjennom hele vintersesongen – brøyting, salting og strøing.",
  },
];

export default function ServicesGrid() {
  const allServices = [
    ...services.map((s) => ({
      slug: s.slug,
      shortTitle: s.shortTitle,
      icon: s.icon,
      description: s.description,
    })),
    ...extraServices,
  ];

  return (
    <section id="tjenester" className="py-20 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionHeading
            eyebrow="Våre tjenester"
            title="Alt du trenger for en trygg "
            highlight="vinter i Bergen"
            description="Vi tilbyr et komplett spekter av vinterdriftstjenester for private og bedrifter i Bergen og omegn."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {allServices.map((service) => {
            const Icon = iconMap[service.icon] || Snowflake;
            return (
              <div
                key={service.shortTitle}
                className="group bg-white border border-[#D4CFC6] hover:border-[#1C3A5F]/30 rounded-xl p-6 transition-all duration-200 hover:shadow-md"
              >
                {/* Top accent bar */}
                <div className="w-10 h-0.5 bg-[#1C3A5F] mb-5" />
                <div className="p-2.5 rounded-lg bg-[#D6EAF8]/40 w-fit mb-4">
                  <Icon className="h-5 w-5 text-[#1C3A5F]" />
                </div>
                <h3 className="font-serif text-[#1A1A1A] font-bold text-lg mb-2">
                  {service.shortTitle}
                </h3>
                <p className="text-[#6B6B6B] text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                {service.slug ? (
                  <Link
                    href={`/tjenester/${service.slug}`}
                    className="inline-flex items-center gap-1 text-[#1C3A5F] text-sm font-semibold hover:gap-2 transition-all"
                  >
                    Les mer <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    href="/kontakt-oss"
                    className="inline-flex items-center gap-1 text-[#1C3A5F] text-sm font-semibold hover:gap-2 transition-all"
                  >
                    Kontakt oss <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
