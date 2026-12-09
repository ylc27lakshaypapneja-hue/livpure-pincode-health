import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES, cityToPinResult, getCityBySlug, getTdsBand } from "@/lib/health";
import { PinCodeHealthClient } from "@/components/PinCodeHealthClient";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export function generateStaticParams() {
  return CITIES.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) {
    return { title: "City Not Found | Livpure Pin-Code Health" };
  }

  const band = getTdsBand(city.tdsPpm);
  const peakAqi = Math.max(...city.monthlyAqi);

  return {
    title: `${city.name} Water Quality (TDS ${city.tdsPpm} ppm) & AQI | Livpure Pin-Code Health`,
    description: `Indicative water TDS in ${city.name} is ~${city.tdsPpm} ppm (${band.label}) with seasonal AQI peaking at ${peakAqi}. Check your exact ${city.name} pin code and recommended Livpure purifier.`,
    openGraph: {
      title: `${city.name} Water TDS & Seasonal AQI Report — Livpure Pin-Code Health`,
      description: `Indicative TDS: ${city.tdsPpm} ppm (${band.label}). Check your pin code or book a free doorstep water test.`,
    },
  };
}

export default async function CityWaterQualityPage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    notFound();
  }

  const initialResult = cityToPinResult(city);
  const band = getTdsBand(city.tdsPpm);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${city.name} Water Quality & Air Quality Report`,
    description: city.verdict,
    about: {
      "@type": "Place",
      name: `${city.name}, ${city.state}, India`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PinCodeHealthClient
        initialResult={initialResult}
        heroTitle={`Water & air quality in ${city.name}`}
        heroSubtitle={`Indicative TDS in ${city.name} is ~${city.tdsPpm} ppm (${band.label}). Enter your exact ${city.name} pin code below or explore the full report.`}
        showCitySeoLink={false}
      />
    </>
  );
}
