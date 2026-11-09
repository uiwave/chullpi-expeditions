import {
  BedDouble,
  BedSingle,
  Refrigerator,
  Sofa,
  Utensils,
  Users,
  WashingMachine,
  Wifi,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Heading from "@/components/uiwave/Heading";

interface Amenity {
  key: string;
  icon: LucideIcon;
}

const AMENITIES: Amenity[] = [
  { key: "kitchen", icon: Utensils },
  { key: "living", icon: Sofa },
  { key: "bedrooms", icon: BedDouble },
  { key: "wifi", icon: Wifi },
  { key: "washer", icon: WashingMachine },
  { key: "fridge", icon: Refrigerator },
  { key: "bar", icon: Wine },
];

export default function ApartmentSection() {
  const t = useTranslations("airbnb.apartment");

  return (
    <section className="relative w-full bg-[#F4F9FA] pt-16 pb-12 lg:pt-30 lg:pb-20">
      <div className="uw-container relative z-10">
        <Heading
          subtitle={t("subtitle")}
          title={t("title")}
          description={t("description")}
          className="text-center"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="border-border/60 h-full rounded-2xl border bg-white p-6 shadow-xs lg:p-8">
              <h3 className="font-heading text-secondary mb-6 text-xl font-semibold">
                {t("amenitiesTitle")}
              </h3>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2" role="list">
                {AMENITIES.map(({ key, icon: Icon }) => (
                  <li key={key} className="flex items-center gap-3">
                    <span className="bg-primary/15 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium">
                      {t(`amenities.${key}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-secondary h-full rounded-2xl p-6 text-white shadow-sm lg:p-8">
              <h3 className="font-heading mb-6 text-xl font-semibold">
                {t("bedsTitle")}
              </h3>
              <ul className="space-y-4" role="list">
                <li className="flex items-start gap-3">
                  <BedDouble
                    className="text-primary mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed text-white/90">
                    {t("beds.double")}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <BedSingle
                    className="text-primary mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed text-white/90">
                    {t("beds.single")}
                  </span>
                </li>
                <li className="flex items-start gap-3 border-t border-white/20 pt-4">
                  <Users
                    className="text-primary mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base font-semibold">
                    {t("beds.capacity")}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
