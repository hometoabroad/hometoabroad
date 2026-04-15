import type { Metadata } from "next";
import CountryPage from "@/components/pages/country-page";
import { countries } from "@/lib/country-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const country = countries.find((c) => c.id === slug);
  if (!country) return { title: "Country Not Found | Home To Abroad" };
  return {
    title: `${country.name} — Study, Work & Migration | Home To Abroad`,
    description: country.description,
  };
}

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.id }));
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <CountryPage country={slug} />;
}
