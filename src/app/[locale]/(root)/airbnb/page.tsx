import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import PageHero from "@/components/uiwave/PageHero";
import AirbnbIntro from "@/components/sections/airbnb/AirbnbIntro";
import TariffSection from "@/components/sections/airbnb/TariffSection";
import LocationSection from "@/components/sections/airbnb/LocationSection";
import ApartmentSection from "@/components/sections/airbnb/ApartmentSection";
import GarageConditionsSection from "@/components/sections/airbnb/GarageConditionsSection";
import AirbnbCta from "@/components/sections/airbnb/AirbnbCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("airbnb"), description: t("description") };
}

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function AirbnbPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "airbnb" });

  return (
    <>
      <PageHero title={t("hero.title")} />
      <AirbnbIntro />
      <TariffSection />
      <LocationSection />
      <ApartmentSection />
      <GarageConditionsSection />
      <AirbnbCta />
    </>
  );
}
