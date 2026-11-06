"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";
import TourCardPopular from "@/components/v2/TourCardPopular";
import Heading from "@/components/uiwave/Heading";
import { useTranslations } from "next-intl";
import type { Tour } from "@/types/Tour";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";

interface Props {
  tours: Tour[];
}

export default function PopularToursSection({ tours }: Props) {
  const t = useTranslations("home.machupicchuFeatured");
  const popularTours = tours.filter((tour) => tour.popular);
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    const frame = requestAnimationFrame(onSelect);

    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      cancelAnimationFrame(frame);
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section className="relative w-full pt-16 pb-12 lg:pt-30 lg:pb-20">
      <div className="pointer-events-none absolute top-0 right-0 left-0 z-0 h-[calc(100%-140px)] overflow-hidden sm:h-[calc(100%-160px)] lg:h-[calc(100%-260px)]">
        <Image
          src="/images/bg/tour_bg_1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="uw-container relative z-10">
        <Heading
          subtitle={t("subtitle")}
          title={t("title")}
          description={t("description")}
          className="text-center"
        />
        <div>
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {popularTours.map((tour) => (
                <CarouselItem
                  key={tour.slug}
                  className="basis-1/1 lg:basis-1/4"
                >
                  <TourCardPopular data={tour} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {popularTours.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-1 lg:hidden">
                {popularTours.map((tour, idx) => (
                  <button
                    key={tour.slug}
                    type="button"
                    onClick={() => api?.scrollTo(idx)}
                    aria-label={t("goToSlide", { n: idx + 1 })}
                    aria-current={selectedIndex === idx || undefined}
                    className="flex size-8 cursor-pointer items-center justify-center"
                  >
                    <span
                      className={cn(
                        "size-2.5 rounded-full transition-all duration-300",
                        selectedIndex === idx
                          ? "bg-primary scale-125"
                          : "border-primary/40 border bg-transparent",
                      )}
                    />
                  </button>
                ))}
              </div>
            )}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
