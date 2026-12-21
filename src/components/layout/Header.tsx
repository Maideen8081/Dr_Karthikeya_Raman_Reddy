"use client";

import "./header.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { NavMenuLink, NavMenuPanel } from "./NavMenu";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (adjusting state during render, per React's guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  // Escape closes menus; clicking outside closes a dropdown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header className="practice-header sticky top-0 z-50 bg-white shadow-[0_2px_6px_rgb(25_34_115/0.12)]">
      <div className="relative mx-auto flex h-20 w-[calc(100%-2*var(--spacing-gutter))] max-w-(--container-frame) items-center justify-between gap-3 xl:h-[102px]">
        <div className="xl:w-[163px] xl:shrink-0">
          <Logo className={cn("header-logo", !scrolled && "header-logo-expanded")} />
        </div>

        <nav ref={navRef} aria-label="Main" className="hidden xl:ml-auto xl:mr-5 xl:block">
          <ul className="flex items-center gap-5 text-ink">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    aria-controls={`menu-${item.id}`}
                    aria-current={pathname.startsWith(item.basePath) ? "true" : undefined}
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    className="flex items-center gap-1 whitespace-nowrap type-nav py-2 transition-colors hover:text-brand aria-expanded:text-brand aria-[current=true]:text-brand"
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("size-4 transition-transform", openMenu === item.label && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  {/* Placed against the header frame, clear of the hanging logo on the left. */}
                  <div id={`menu-${item.id}`} hidden={openMenu !== item.label} className="nav-menu absolute top-full pt-3">
                    <NavMenuPanel item={item} pathname={pathname} onSelect={closeMenus} />
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="whitespace-nowrap type-nav py-2 transition-colors hover:text-brand aria-[current=page]:font-semibold aria-[current=page]:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 xl:mr-0 xl:ml-4 xl:gap-6">
          <Link
            href="/contact#appointment"
            className="hidden h-[46px] w-[190px] items-center justify-center rounded-full bg-linear-to-r from-brand to-accent-deep font-semibold text-white shadow-brand transition-[filter,box-shadow] hover:brightness-110 sm:flex"
          >
            <CalendarDays size={21} aria-hidden="true" /> Book Appointment
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-white xl:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.label} className="py-1">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-display text-xl font-semibold [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <ul className="grid gap-1 pb-4 sm:grid-cols-2">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <NavMenuLink link={child} current={pathname === child.href} onSelect={closeMenus} />
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} className="block py-3 font-display text-xl font-semibold">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <ButtonLink href="/contact#appointment" size="lg">
              Book appointment
            </ButtonLink>
            <ButtonLink href={siteConfig.contact.phoneHref} variant="outline" size="lg">
              Call {siteConfig.contact.phone}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
