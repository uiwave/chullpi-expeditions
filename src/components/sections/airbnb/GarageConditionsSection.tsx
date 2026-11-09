import { Car, CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";

const CONDITION_KEYS = ["nightly", "currency", "capacity", "parking"] as const;

export default function GarageConditionsSection() {
  const t = useTranslations("airbnb");

  return (
    <section className="bg-background relative w-full pt-16 pb-12 lg:pt-30 lg:pb-20">
      <div className="uw-container relative z-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Garaje */}
          <div className="border-border/60 rounded-2xl border bg-white p-6 shadow-xs lg:p-8">
            <span className="bg-primary/15 text-primary mb-5 flex size-12 items-center justify-center rounded-full">
              <Car className="size-6" aria-hidden="true" />
            </span>
            <h2 className="font-heading text-secondary mb-3 text-xl font-semibold">
              {t("garage.title")}
            </h2>
            <p className="text-foreground/90 mb-4 text-base leading-relaxed">
              {t("garage.description")}
            </p>
            <p className="border-primary text-foreground/70 border-l-2 pl-4 text-sm leading-relaxed">
              {t("garage.note")}
            </p>
          </div>

          {/* Condiciones */}
          <div className="border-border/60 rounded-2xl border bg-white p-6 shadow-xs lg:p-8">
            <h2 className="font-heading text-secondary mb-6 text-xl font-semibold">
              {t("conditions.title")}
            </h2>
            <ul className="space-y-4" role="list">
              {CONDITION_KEYS.map((key) => (
                <li key={key} className="flex items-start gap-3">
                  <CircleCheck
                    className="text-primary mt-0.5 size-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-foreground/90 text-base leading-relaxed">
                    {t(`conditions.items.${key}`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
