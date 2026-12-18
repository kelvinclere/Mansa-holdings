import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/contact";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(`Hello ${site.name}, I'd like help finding a property.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-champagne/60 focus-visible:outline-none md:right-8 md:bottom-8"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
