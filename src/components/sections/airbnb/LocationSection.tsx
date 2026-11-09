import { Check, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import Heading from "@/components/uiwave/Heading";

const NEARBY_KEYS = [
  "plaza",
  "shops",
  "restaurants",
  "qoricancha",
  "monuments",
] as const;

export default function LocationSection() {
  const t = useTranslations("airbnb.location");

  return (
    <section className="bg-background relative w-full pt-16 pb-12 lg:pt-30 lg:pb-20">
      <div className="uw-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Heading
              subtitle={t("subtitle")}
              title={t("title")}
              description={t("description")}
              className="mb-0"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="border-border/60 rounded-2xl border bg-white p-6 shadow-xs lg:p-8">
              <h3 className="font-heading text-secondary mb-6 flex items-center gap-2.5 text-xl font-semibold">
                <span className="bg-primary/15 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                {t("nearbyTitle")}
              </h3>
              <ul className="space-y-4" role="list">
                {NEARBY_KEYS.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <span className="bg-primary/15 text-primary mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-foreground/90 text-base leading-relaxed">
                      {t(`nearby.${key}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
