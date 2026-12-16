import { site } from "@/data/site";
import { WhatsappIcon } from "./icons";

/** Floating "chat on WhatsApp" button, bottom-right on every page. */
export function WhatsAppFab() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.6)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsappIcon className="size-6" />
      <span className="hidden max-w-0 overflow-hidden text-[14px] font-medium whitespace-nowrap transition-[max-width,margin] duration-300 group-hover:mr-1 group-hover:max-w-40 sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
