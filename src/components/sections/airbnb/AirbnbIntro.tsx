import Image from "next/image";
import { cn } from "cn";
import { useTranslations } from "next-intl";
import Heading from "@/components/uiwave/Heading";

const GALLERY_IMAGES = [
  "/images/airbnb/IMG-20261013-WA0004.jpg",
  "/images/airbnb/IMG-20261013-WA0005.jpg",
  "/images/airbnb/IMG-20261013-WA0006.jpg",
  "/images/airbnb/IMG-20261013-WA0007.jpg",
  "/images/airbnb/IMG-20261013-WA0008.jpg",
  "/images/airbnb/IMG-20261013-WA0009.jpg",
];

export default function AirbnbIntro() {
  const t = useTranslations("airbnb");

  return (
    <section className="bg-background relative w-full pt-16 pb-12 lg:pt-30 lg:pb-20">
      <div className="uw-container relative z-10">
        <Heading
          subtitle={t("intro.subtitle")}
          title={t("intro.title")}
          description={t("intro.description")}
          className="text-center"
        />

        <div
          role="group"
          aria-label={t("gallery.title")}
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
        >
          {GALLERY_IMAGES.map((src, index) => (
            <figure
              key={src}
              className={cn(
                "group relative overflow-hidden rounded-2xl shadow-sm",
                index === 0 && "col-span-2 aspect-square md:row-span-2",
                index > 0 &&
                  index < GALLERY_IMAGES.length - 1 &&
                  "aspect-square",
                index === GALLERY_IMAGES.length - 1 &&
                  "col-span-2 aspect-2/1 md:col-span-1 md:aspect-square",
              )}
            >
              <Image
                src={src}
                alt={t("gallery.alt", { n: index + 1 })}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 50vw, 33vw"
                }
                priority={index === 0}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
