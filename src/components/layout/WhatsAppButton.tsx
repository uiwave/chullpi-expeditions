import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/site";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/51${siteConfig.contact.phone}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2s] motion-reduce:animate-none"
      />
      <FaWhatsapp aria-hidden="true" className="relative size-7 text-white" />
    </a>
  );
}
