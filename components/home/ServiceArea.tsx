import { MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data/siteConfig";
import SectionHeading from "@/components/shared/SectionHeading";

export default function ServiceArea() {
  return (
    <section className="py-20 bg-[#EDEAE0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeading
              eyebrow="Tjenesteområde"
              title="Vi dekker hele "
              highlight="Bergen"
              description="Vi opererer i alle bydeler i Bergen kommune og omegn. Uansett hvor i Bergen du er, er vi klar til å hjelpe deg med vintervedlikehold."
            />

            <div className="mt-8 grid grid-cols-2 gap-2.5">
              {siteConfig.serviceAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 p-3 rounded-lg bg-white border border-[#D4CFC6]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#1C3A5F] shrink-0" />
                  <span className="text-[#1A1A1A] text-sm">{area}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[#6B6B6B] text-sm">
              Usikker på om vi dekker ditt område?{" "}
              <a
                href={`tel:${siteConfig.phonePlain}`}
                className="text-[#1C3A5F] font-semibold hover:underline"
              >
                Ring oss på {siteConfig.phone}
              </a>{" "}
              for å høre mer.
            </p>
          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden border border-[#D4CFC6]">
            <iframe
              width="100%"
              height="400px"
              src={`https://maps.google.com/maps?width=600&height=400&hl=no&q=${encodeURIComponent(siteConfig.address)}&z=14&output=embed`}
              allowFullScreen
              loading="lazy"
              title="Kart over tjenesteområde i Bergen"
              style={{ border: 0, display: "block" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
