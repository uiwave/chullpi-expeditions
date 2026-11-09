import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/site";

export default function AirbnbCta() {
  const t = useTranslations("airbnb.cta");

  return (
    <section className="bg-secondary relative w-full overflow-hidden py-16 lg:py-24">
      <div
        className="bg-primary/20 pointer-events-none absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="bg-primary/10 pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="uw-container relative z-10">
        <div className="mx-auto max-w-3xl text-center text-white">
          <h2 className="font-heading mb-4 text-3xl leading-snug font-bold lg:text-5xl">
            {t("title")}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-pretty text-white/85">
            {t("description")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/51${siteConfig.contact.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-7 py-3.5 font-medium text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#1fbe5b]"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" />
              {t("whatsapp")}
            </a>

            <Link
              href={ROUTES.CONTACT}
              className="group hover:text-secondary inline-flex items-center gap-2.5 rounded-xl border border-white/40 px-7 py-3.5 font-medium text-white transition-colors duration-300 hover:bg-white"
            >
              {t("contact")}
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
