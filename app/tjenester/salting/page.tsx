import type { Metadata } from "next";
import { getServiceBySlug } from "@/lib/data/services";
import ServicePageTemplate from "@/components/shared/ServicePageTemplate";
import { notFound } from "next/navigation";

const service = getServiceBySlug("salting");

export const metadata: Metadata = {
  title: service?.metaTitle,
  description: service?.metaDescription,
};

export default function SaltingPage() {
  if (!service) return notFound();
  return <ServicePageTemplate service={service} />;
}
