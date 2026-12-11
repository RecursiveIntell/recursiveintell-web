"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, businessNavigation, navigationGroups } from "../config/site";
import { BrandMark } from "./BrandMark";

const systemLinks = [
  ["/mnemes", "Overview"],
  ["/product", "Memory server"],
  ["/node", "Node R1"],
  ["/proof", "Evidence"],
  ["/platform", "Architecture"],
  ["/install", "Installation"],
] as const;

export function StudioHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState("");
  const trigger = useRef<HTMLButtonElement | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  function dismiss() {
    setOpen(false);
    setGroup("");
  }
  useEffect(() => {
    if (open) nav.current?.querySelector("a")?.focus();
  }, [open]);
  useEffect(() => {
    if (!open && !group) return;
    function outside(e: Event) {
      const target = e.target as Node;
      if (!nav.current?.contains(target) && !button.current?.contains(target))
        dismiss();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (group) {
        setGroup("");
        trigger.current?.focus();
      } else {
        dismiss();
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open, group]);
  const isSystem = systemLinks.some(([href]) => href === path);
  return (
    <>
      <a className="studio-skip" href="#main-content">
        Skip to content
      </a>
      <header className="studio-header">
        <div className="studio-shell studio-header-row">
          <Link
            className="studio-brand"
            href="/"
            aria-label="RecursiveIntell home"
          >
            <BrandMark />
            <span>
              Recursive<span>Intell</span>
              <small>INDEPENDENT SYSTEMS ENGINEERING</small>
            </span>
          </Link>
          <button
            ref={button}
            className="studio-menu"
            aria-controls="studio-navigation"
            aria-expanded={open}
            onClick={() => (open ? dismiss() : setOpen(true))}
            type="button"
          >
            {open ? "Close −" : "Menu +"}
          </button>
          <nav
            ref={nav}
            id="studio-navigation"
            className={open ? "is-open" : ""}
            aria-label="Primary navigation"
          >
            {businessNavigation.map((item) => {
              const active = path.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    path === item.href ? "page" : active ? "true" : undefined
                  }
                  onClick={dismiss}
                >
                  {item.label}
                </Link>
              );
            })}
            {navigationGroups.map(({ label, links }) => {
              const expanded = group === label;
              const containsPage = links.some(
                ([href]) => path === href || path.startsWith(href + "/"),
              );
              return (
                <div
                  className="studio-group"
                  key={label}
                  onBlur={(event) => {
                    if (
                      expanded &&
                      !event.currentTarget.contains(event.relatedTarget)
                    )
                      setGroup("");
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={label + "-links"}
                    data-current={
                      containsPage || (label === "Engineering" && isSystem)
                    }
                    onClick={(event) => {
                      trigger.current = event.currentTarget;
                      setGroup(expanded ? "" : label);
                    }}
                  >
                    {label}
                    <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                  </button>
                  <div id={label + "-links"} hidden={!expanded}>
                    {links.map(([href, name]) => (
                      <Link
                        href={href}
                        key={href}
                        aria-current={path === href ? "page" : undefined}
                        onClick={dismiss}
                      >
                        {name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
            <Link
              aria-current={path === "/contact" ? "page" : undefined}
              href="/contact"
              className="studio-nav-contact"
              onClick={dismiss}
            >
              Let’s talk <span>↗</span>
            </Link>
          </nav>
        </div>
      </header>
      {isSystem && (
        <nav className="studio-system-nav" aria-label="Mnemes navigation">
          <div className="studio-shell">
            <span>
              Mnemes <small>A RecursiveIntell system</small>
            </span>
            {systemLinks.map(([href, label]) => (
              <Link
                href={href}
                key={href}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
      <div id="main-content" tabIndex={-1} />
    </>
  );
}

export function StudioFooter() {
  return (
    <footer className="studio-footer">
      <div className="studio-shell">
        <div className="studio-footer-grid">
          <div>
            <Link className="studio-footer-brand" href="/">
              <BrandMark /> RecursiveIntell
            </Link>
            <p>
              Independent AI systems engineering
              <br />
              by Josh Stevenson. Albertville, Alabama.
            </p>
            <span className="studio-availability">
              <i /> Open to engineering conversations
            </span>
          </div>
          <div>
            <small>EXPLORE</small>
            <Link href="/work">Selected work</Link>
            <Link href="/research">Public research</Link>
            <Link href="/ares">Ares workbench</Link>
            <Link href="/evidence">Engineering evidence</Link>
            <Link href="/changes">Change history</Link>
            <Link href="/systems">Architecture map</Link>
            <Link href="/portfolio">Repository library</Link>
            <Link href="/workshop">Circuit Workshop</Link>

            <Link href="/mnemes">Mnemes</Link>
            <Link href="/doctrine">Engineering approach</Link>
          </div>
          <div>
            <small>WORK TOGETHER</small>
            <Link href="/contact/project">Start a project</Link>
            <Link href="/pricing">Pricing & support</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/locations/north-alabama">North Alabama</Link>
            <Link href="/demos">Interactive demos</Link>
            <Link href="/tools">Free tools</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/about">About RecursiveIntell</Link>
            <Link href="/josh">Meet Josh</Link>
            <Link href="/services">Services + consulting</Link>
            <a href={contact.careerHref}>Engineering roles</a>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <small>ELSEWHERE</small>
            <a
              href="https://github.com/RecursiveIntell"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://crates.io/users/RecursiveIntell"
              target="_blank"
              rel="noreferrer"
            >
              crates.io ↗
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          </div>
        </div>
        <div className="studio-footer-bottom">
          <span>© 2026 RecursiveIntell</span>
          <span>Built in the open. Evidence linked to the work.</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
