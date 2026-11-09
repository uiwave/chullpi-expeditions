import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";

interface MapSectionProps {
  embedSrc?: string;
}

const DEFAULT_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3879.2086864341954!2d-71.97632462491337!3d-13.522780986845865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDMxJzIyLjAiUyA3McKwNTgnMjUuNSJX!5e0!3m2!1ses!2spe!4v1794236336142!5m2!1ses!2spe";

const MAPS_LINK =
  "https://www.google.com/maps?q=-13.522781,-71.9737497&z=17&hl=es";

export default function Map({ embedSrc = DEFAULT_EMBED_SRC }: MapSectionProps) {
  const t = useTranslations("contact.map");

  return (
    <section
      aria-label={t("aria")}
      className="relative h-100 w-full overflow-hidden sm:h-120 lg:h-130"
    >
      <div className="relative h-full w-full contrast-105 grayscale-20 transition-all duration-500 hover:grayscale-0">
        <iframe
          src={embedSrc}
          title={t("aria")}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0"
        />
      </div>

      <a
        href={MAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="text-secondary hover:bg-primary absolute right-4 bottom-4 z-10 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium shadow-lg transition-colors duration-300 hover:text-white"
      >
        <ExternalLink className="size-4" aria-hidden="true" />
        {t("openLink")}
      </a>
    </section>
  );
}
