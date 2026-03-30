import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUs from "@/components/home/WhyUs";
import HowItWorks from "@/components/home/HowItWorks";
import ServiceArea from "@/components/home/ServiceArea";
import CTASection from "@/components/home/CTASection";
import { siteConfig } from "@/lib/data/siteConfig";

export const metadata: Metadata = {
  title: `Snørydding Bergen | ${siteConfig.name} av Plenklipperen`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.phonePlain,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nordre Vardhaugen 71",
    addressLocality: "Sandsli",
    postalCode: "5253",
    addressCountry: "NO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 60.311552,
    longitude: 5.279411,
  },
  areaServed: {
    "@type": "City",
    name: "Bergen",
  },
  serviceType: [
    "Snørydding",
    "Brøyting",
    "Salting",
    "Strøing",
    "Vintervedlikehold",
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyUs />
      <HowItWorks />
      <ServiceArea />
      <CTASection />
    </>
  );
}
