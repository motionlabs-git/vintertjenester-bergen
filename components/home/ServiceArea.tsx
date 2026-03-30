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
          <div className="relative rounded-xl overflow-hidden border border-[#D4CFC6] aspect-4/3">
            <iframe
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=${encodeURIComponent(
                siteConfig.address
              )}&zoom=11`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kart over tjenesteområde i Bergen"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
