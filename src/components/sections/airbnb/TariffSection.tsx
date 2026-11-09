import { useTranslations } from "next-intl";
import Heading from "@/components/uiwave/Heading";

interface TariffRow {
  labelKey: "matrimonial" | "double" | "group";
  guests?: number;
  price: number;
}

const TARIFF_ROWS: TariffRow[] = [
  { labelKey: "matrimonial", price: 50 },
  { labelKey: "double", price: 50 },
  { labelKey: "group", guests: 3, price: 65 },
  { labelKey: "group", guests: 4, price: 80 },
  { labelKey: "group", guests: 5, price: 95 },
  { labelKey: "group", guests: 6, price: 110 },
  { labelKey: "group", guests: 7, price: 125 },
  { labelKey: "group", guests: 8, price: 140 },
  { labelKey: "group", guests: 9, price: 155 },
];

export default function TariffSection() {
  const t = useTranslations("airbnb.tariff");

  const getLabel = (row: TariffRow) =>
    row.guests ? t("group", { n: row.guests }) : t(row.labelKey);

  return (
    <section className="relative w-full bg-[#F4F9FA] pt-16 pb-12 lg:pt-30 lg:pb-20">
      <div className="uw-container relative z-10">
        <Heading
          subtitle={t("subtitle")}
          title={t("title")}
          description={t("description")}
          className="text-center"
        />

        {/* Tabla en desktop */}
        <div className="border-border/60 mx-auto hidden max-w-3xl overflow-hidden rounded-2xl border bg-white shadow-sm md:block">
          <table className="w-full text-left">
            <thead className="bg-secondary text-white">
              <tr>
                <th
                  scope="col"
                  className="font-heading px-6 py-4 text-base font-semibold"
                >
                  {t("roomHeader")}
                </th>
                <th
                  scope="col"
                  className="font-heading px-6 py-4 text-right text-base font-semibold"
                >
                  {t("priceHeader")}
                </th>
              </tr>
            </thead>
            <tbody>
              {TARIFF_ROWS.map((row, index) => (
                <tr
                  key={index}
                  className={index % 2 === 1 ? "bg-[#F4F9FA]" : "bg-white"}
                >
                  <td className="px-6 py-3.5 text-sm sm:text-base">
                    {getLabel(row)}
                  </td>
                  <td className="text-primary px-6 py-3.5 text-right font-semibold whitespace-nowrap">
                    US$ {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tarjetas en móvil */}
        <ul className="mx-auto max-w-md space-y-3 md:hidden" role="list">
          {TARIFF_ROWS.map((row, index) => (
            <li
              key={index}
              className="border-border/60 flex items-center justify-between gap-4 rounded-xl border bg-white px-5 py-3.5 shadow-xs"
            >
              <span className="text-sm font-medium">{getLabel(row)}</span>
              <span className="text-primary shrink-0 font-semibold">
                US$ {row.price}
              </span>
            </li>
          ))}
        </ul>

        <p className="text-foreground/70 mx-auto mt-6 max-w-2xl text-center text-sm">
          {t("note")}
        </p>
      </div>
    </section>
  );
}
