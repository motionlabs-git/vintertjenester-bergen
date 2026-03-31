import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Phone, ArrowRight, MapPin } from "lucide-react";
import { getServiceBySlug, services } from "@/lib/data/services";
import { getAreaBySlug, areas } from "@/lib/data/areas";
import { siteConfig } from "@/lib/data/siteConfig";
import CTAButton from "@/components/shared/CTAButton";

interface Props {
  params: Promise<{ slug: string; area: string }>;
}

export async function generateStaticParams() {
  return services.flatMap((service) =>
    areas.map((area) => ({ slug: service.slug, area: area.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, area } = await params;
  const service = getServiceBySlug(slug);
  const areaData = getAreaBySlug(area);
  if (!service || !areaData) return {};

  const title = `${service.shortTitle} ${areaData.name} Bergen`;
  const description = `Profesjonell ${service.shortTitle.toLowerCase()} i ${areaData.name}, Bergen. Rask respons, pålitelig service og faste vinteravtaler. Ring ${siteConfig.phone}.`;

  return {
    title,
    description,
    openGraph: { title, description },
    alternates: {
      canonical: `${siteConfig.url}/tjenester/${slug}/${area}`,
    },
  };
}

export default async function AreaServicePage({ params }: Props) {
  const { slug, area } = await params;
  const service = getServiceBySlug(slug);
  const areaData = getAreaBySlug(area);

  if (!service || !areaData) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.shortTitle} ${areaData.name}`,
    description: `Profesjonell ${service.shortTitle.toLowerCase()} i ${areaData.name}, Bergen.`,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.phonePlain,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Nordre Vardhaugen 71",
        addressLocality: "Sandsli",
        postalCode: "5253",
        addressCountry: "NO",
      },
    },
    areaServed: {
      "@type": "Place",
      name: `${areaData.name}, Bergen`,
    },
    url: `${siteConfig.url}/tjenester/${slug}/${area}`,
  };

  const relatedServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#6B6B6B] mb-8 flex-wrap">
            <Link href="/" className="hover:text-[#1C3A5F] transition-colors">Hjem</Link>
            <span>/</span>
            <Link href="/#tjenester" className="hover:text-[#1C3A5F] transition-colors">Tjenester</Link>
            <span>/</span>
            <Link href={`/tjenester/${slug}`} className="hover:text-[#1C3A5F] transition-colors">
              {service.shortTitle}
            </Link>
            <span>/</span>
            <span className="text-[#1A1A1A]">{areaData.name}</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-4">
              <MapPin className="h-3.5 w-3.5" />
              {areaData.name}, Bergen
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1A1A1A] leading-tight mb-6">
              {service.shortTitle} i{" "}
              <span className="text-[#1C3A5F]">{areaData.name}</span>
            </h1>
            <p className="text-[#6B6B6B] text-lg leading-relaxed mb-8">
              Vi tilbyr profesjonell {service.shortTitle.toLowerCase()} i{" "}
              {areaData.name} – {areaData.description}. Rask respons og
              pålitelig service hele vinteren.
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
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-4">
                  {service.shortTitle} i {areaData.name}, Bergen
                </h2>
                <div className="text-[#6B6B6B] text-sm leading-relaxed space-y-4">
                  <p>
                    Vi leverer profesjonell {service.shortTitle.toLowerCase()} i{" "}
                    {areaData.name} – {areaData.description}. Med lokalkunnskap om
                    Bergens vinterforhold sørger vi for at ditt uteområde alltid er
                    trygt og tilgjengelig.
                  </p>
                  <p>
                    {service.longDescription.split("\n\n")[0]}
                  </p>
                  <p>
                    Vintertjenester Bergen betjener alle adresser i {areaData.name}{" "}
                    med rask respons og garanti for utrykning. Ta kontakt for et
                    uforpliktende tilbud tilpasset ditt behov og ditt areal i{" "}
                    {areaData.name}.
                  </p>
                </div>
              </div>

              {/* Included */}
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1A1A1A] mb-4">
                  Hva er inkludert
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-[#1C3A5F] shrink-0 mt-0.5" />
                      <span className="text-[#6B6B6B] text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* CTA */}
              <div className="bg-[#1C3A5F] rounded-xl p-6">
                <h3 className="font-serif text-white font-bold text-lg mb-2">
                  Trenger du {service.shortTitle.toLowerCase()} i {areaData.name}?
                </h3>
                <p className="text-[#D6EAF8]/80 text-sm mb-5">
                  Ta kontakt for et uforpliktende tilbud. Vi dekker hele {areaData.name} i Bergen.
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

              {/* Other areas */}
              <div className="bg-[#F5F0E8] border border-[#D4CFC6] rounded-xl p-6">
                <h3 className="font-serif text-[#1A1A1A] font-bold text-base mb-3">
                  {service.shortTitle} i andre bydeler
                </h3>
                <ul className="space-y-2">
                  {areas
                    .filter((a) => a.slug !== area)
                    .map((a) => (
                      <li key={a.slug}>
                        <Link
                          href={`/tjenester/${slug}/${a.slug}`}
                          className="flex items-center gap-2 text-sm text-[#6B6B6B] hover:text-[#1C3A5F] transition-colors"
                        >
                          <MapPin className="h-3 w-3 shrink-0" />
                          {service.shortTitle} {a.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Full service page link */}
              <Link
                href={`/tjenester/${slug}`}
                className="flex items-center justify-between p-4 bg-white border border-[#D4CFC6] hover:border-[#1C3A5F]/30 rounded-lg text-sm transition-all group"
              >
                <span className="text-[#1A1A1A] font-medium group-hover:text-[#1C3A5F]">
                  Les mer om {service.shortTitle}
                </span>
                <ArrowRight className="h-4 w-4 text-[#1C3A5F]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-12 bg-[#EDEAE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1C3A5F] mb-6">
            Andre tjenester i {areaData.name}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((s) => (
              <Link
                key={s.slug}
                href={`/tjenester/${s.slug}/${area}`}
                className="group flex items-center justify-between p-4 bg-white border border-[#D4CFC6] hover:border-[#1C3A5F]/30 rounded-lg transition-all hover:shadow-sm"
              >
                <div>
                  <p className="font-serif font-bold text-[#1A1A1A] text-sm group-hover:text-[#1C3A5F] transition-colors">
                    {s.shortTitle} {areaData.name}
                  </p>
                  <p className="text-[#6B6B6B] text-xs mt-0.5 line-clamp-1">
                    {s.description}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#1C3A5F] shrink-0 ml-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
