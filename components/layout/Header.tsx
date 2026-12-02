"use client";

import {
  ArrowRight,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { primaryNav } from "@/lib/navigation";
import { siteConfig, whatsappHref } from "@/lib/site";

function isPathActive(pathname: string, href: string | undefined): boolean {
  if (!href) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (mobileOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("no-scroll");
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      document.documentElement.classList.remove("no-scroll");
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__note">
            <MapPin aria-hidden="true" />
            <span>124 rescued cows in care near Hyderabad</span>
          </p>
          <a className="topbar__contact" href={`tel:${siteConfig.contact.phoneHref}`}>
            <Phone aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} ref={headerRef}>
        <div className="container header__inner">
          <Logo />

          <nav className="primary-nav" aria-label="Primary navigation">
            <ul className="nav-list">
              {primaryNav.map((group) => {
                if (!group.children) {
                  return (
                    <li className="nav-item" key={group.label}>
                      <Link
                        href={group.href ?? "/"}
                        className="nav-link"
                        aria-current={isPathActive(pathname, group.href) ? "page" : undefined}
                        onClick={() => setOpenMenu(null)}
                      >
                        {group.label}
                      </Link>
                    </li>
                  );
                }

                const isOpen = openMenu === group.label;
                const groupActive = group.children.some((child) => isPathActive(pathname, child.href));
                const panelId = `nav-panel-${group.label.replace(/\s+/g, "-").toLowerCase()}`;

                return (
                  <li className={`nav-item${isOpen ? " is-open" : ""}`} key={group.label}>
                    <button
                      type="button"
                      className="nav-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(isOpen ? null : group.label)}
                      style={groupActive ? { color: "var(--saffron-ink)" } : undefined}
                    >
                      {group.label}
                      <ChevronDown aria-hidden="true" />
                    </button>
                    {isOpen ? (
                      <div className="nav-dropdown" id={panelId}>
                        {group.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="nav-dropdown__link"
                            aria-current={isPathActive(pathname, child.href) ? "page" : undefined}
                            onClick={() => setOpenMenu(null)}
                          >
                            <span className="nav-dropdown__title">{child.label}</span>
                            {child.description ? (
                              <span className="nav-dropdown__desc">{child.description}</span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={`tel:${siteConfig.contact.phoneHref}`}>
              <Phone aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <Link href="/donate" className="btn btn--primary header-donate" aria-label="Donate">
              <Heart aria-hidden="true" />
              <span className="btn-label">Donate</span>
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        className="mobile-dialog"
        aria-label="Mobile navigation"
        onCancel={() => setMobileOpen(false)}
        onClose={() => setMobileOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setMobileOpen(false);
        }}
      >
        <div className="mobile-dialog__inner">
          <div className="mobile-dialog__head">
            <Logo />
            <button type="button" className="icon-btn" aria-label="Close menu" onClick={closeMobile}>
              <X aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-nav" aria-label="Mobile primary navigation">
            {primaryNav.map((group) => (
              <div className="mobile-nav__group" key={group.label}>
                {group.children ? (
                  <>
                    <p className="mobile-nav__label">{group.label}</p>
                    {group.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="mobile-nav__sublink"
                        onClick={closeMobile}
                      >
                        {child.label}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    ))}
                  </>
                ) : (
                  <Link
                    href={group.href ?? "/"}
                    className="mobile-nav__link"
                    onClick={closeMobile}
                    aria-current={isPathActive(pathname, group.href) ? "page" : undefined}
                  >
                    {group.label}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="mobile-dialog__foot">
            <Link href="/donate" className="btn btn--primary btn--lg" onClick={closeMobile}>
              <Heart aria-hidden="true" />
              Donate now
            </Link>
            <a
              className="btn btn--secondary"
              href={whatsappHref("Namaste! I would like to know more about Gau Seva Goshala.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              WhatsApp us
            </a>
            <p>{siteConfig.contact.phoneDisplay} · {siteConfig.contact.email}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}