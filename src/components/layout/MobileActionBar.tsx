import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

/** Fixed bottom bar on phones: call and book are always one tap away. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={siteConfig.contact.phoneHref}
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 font-semibold"
        >
          <Phone className="size-4" aria-hidden="true" /> Call now
        </a>
        <Link
          href="/contact#appointment"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white"
        >
          <CalendarCheck className="size-4" aria-hidden="true" /> Book visit
        </Link>
      </div>
    </div>
  );
}
