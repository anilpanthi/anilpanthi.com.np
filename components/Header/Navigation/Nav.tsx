"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { scrollToHashTarget } from "../../Ui/scrollToHash";
import styles from "./Nav.module.css";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#works", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

const MOBILE_QUERY = "(max-width: 768px)";

export default function Nav() {
  const pathname = usePathname();
  const menuId = useId();
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    const mql = window.matchMedia(MOBILE_QUERY);

    const syncPopoverAttr = () => {
      if (!supportsPopover) return;
      if (mql.matches) {
        if (!menu.hasAttribute("popover")) {
          menu.setAttribute("popover", "auto");
        }
      } else {
        menu.removeAttribute("popover");
        setIsOpen(false);
      }
    };

    const handleToggle = (event: ToggleEvent) => {
      setIsOpen(event.newState === "open");
    };

    const handleMediaChange = () => {
      syncPopoverAttr();
      if (!mql.matches) {
        setIsOpen(false);
      }
    };

    syncPopoverAttr();
    menu.addEventListener("toggle", handleToggle);
    mql.addEventListener("change", handleMediaChange);

    return () => {
      menu.removeEventListener("toggle", handleToggle);
      mql.removeEventListener("change", handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const menu = menuRef.current;
    if (!menu || menu.hasAttribute("popover")) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (!menu.contains(target) && !buttonRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const handleTriggerClick = () => {
    const menu = menuRef.current;
    if (menu?.hasAttribute("popover")) return;
    setIsOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    const menu = menuRef.current;
    if (menu?.hasAttribute("popover")) {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if popover was already closed
      }
    }
    setIsOpen(false);
  };

  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls={menuId}
        popoverTarget={menuId}
        popoverTargetAction="toggle"
        onClick={handleTriggerClick}
      >
        <svg
          className={styles.menuIcon}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect className={styles.lineTop} x="4" y="6.1" width="16" height="1.8" rx="0.9" />
          <rect className={styles.lineMiddle} x="4" y="11.1" width="16" height="1.8" rx="0.9" />
          <rect className={styles.lineBottom} x="4" y="16.1" width="16" height="1.8" rx="0.9" />
        </svg>
      </button>

      <ul
        ref={menuRef}
        id={menuId}
        className={`${styles.navLinks} ${isOpen ? styles.openFallback : ""}`}
      >
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={pathname === href ? styles.active : ""}
              aria-current={pathname === href ? "page" : undefined}
              onClick={(event) => {
                handleLinkClick();
                scrollToHashTarget(href, event);
              }}
            >
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
