"use client";

import { useEffect, useRef, useState } from "react";
import { NAV, type NavItem } from "./nav-data";

function Chevron() {
  return (
    <svg
      className="pivot-nav__submenu-icon"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/**
 * Burger button and primary menu. On desktop the dropdowns open on hover and
 * focus through the theme CSS alone. Below 1375px the theme turns the menu
 * into a slide-in panel, and the state here drives the classes it expects
 * (`is-open`, `inner-open`, `lowest-open`).
 */
export function PrimaryNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("pivot-nav-open", open);
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!navRef.current?.contains(target) && !toggleRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("pivot-nav-open"), []);

  const toggle = (key: string) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  const renderItem = (item: NavItem, depth: number, key: string) => {
    const hasChildren = !!item.children?.length;
    const isOpen = !!expanded[key];
    return (
      <li key={key} className={hasChildren ? "menu-item menu-item-has-children" : "menu-item"}>
        <a href={item.href}>{item.label}</a>
        {hasChildren && (
          <>
            <button
              type="button"
              className="pivot-nav__submenu-toggle"
              aria-expanded={isOpen}
              aria-label={`${isOpen ? "Hide" : "Show"} submenu for ${item.label}`}
              onClick={() => toggle(key)}
            >
              <Chevron />
            </button>
            <ul
              className={
                depth === 0
                  ? `sub-menu pivot-nav__submenu${isOpen ? " inner-open" : ""}`
                  : `sub-menu${isOpen ? " lowest-open" : ""}`
              }
            >
              {item.children!.map((child, i) => renderItem(child, depth + 1, `${key}-${i}`))}
            </ul>
          </>
        )}
      </li>
    );
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={open ? "navToggle is-open" : "navToggle"}
        aria-expanded={open}
        aria-controls="pivot-nav-list"
        aria-label="main menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="navBar" aria-hidden="true" />
        <span className="navBar" aria-hidden="true" />
        <span className="navBar" aria-hidden="true" />
      </button>
      <div
        ref={navRef}
        className={
          open ? "pivot-header__nav main-navigation is-open" : "pivot-header__nav main-navigation"
        }
        id="pivot-nav-list"
      >
        <nav className="pivot-nav" aria-label="Primary">
          <ul id="pivot-primary-menu" className="pivot-nav__list">
            {NAV.map((item, i) => renderItem(item, 0, String(i)))}
          </ul>
        </nav>
      </div>
    </>
  );
}
