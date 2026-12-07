"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  EMAIL,
  PAGE_IDS,
  PAGE_ROUTES,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_FREE_DEMO,
  WHATSAPP_GENERAL,
  type PageId,
} from "@/data/vedaverba";
import { SocialLinks } from "@/components/SocialLinks";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  // Support legacy hash links like /#about by redirecting to /about
  useEffect(() => {
    const redirectLegacyHash = () => {
      const raw = window.location.hash.slice(1) as PageId;
      if (raw && PAGE_IDS.includes(raw)) {
        router.replace(PAGE_ROUTES[raw]);
      }
    };

    redirectLegacyHash();
    window.addEventListener("hashchange", redirectLegacyHash);
    return () => window.removeEventListener("hashchange", redirectLegacyHash);
  }, [router]);

  useEffect(() => {
    setMenuOpen(false);
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const selector =
      ".page.on h1,.page.on h2,.page.on h3,.page.on .pill,.page.on .course,.page.on .lv,.page.on .quote,.page.on .row,.page.on .narrow>p,.page.on .free p,.page.on .wrap>p,.page.on .btn";

    const parentCounts = new WeakMap<Element, number>();
    const targets: HTMLElement[] = [];

    document.querySelectorAll(selector).forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      if (el.closest(".hero")) return;
      const parent = el.parentElement;
      if (parent && parent.closest(".pill,.course,.lv,.quote")) return;

      if (!el.dataset.rvDelaySet) {
        const count = parent ? (parentCounts.get(parent) ?? 0) : 0;
        if (parent) {
          parentCounts.set(parent, count + 1);
        }
        el.style.setProperty("--d", `${Math.min(count, 5) * 0.09}s`);
        el.dataset.rvDelaySet = "1";
      }

      el.classList.add("rv");
      targets.push(el);
    });

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("in")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleSameRouteClick = (targetPath: string) => {
    setMenuOpen(false);
    if (pathname === targetPath && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <symbol id="lotus" viewBox="500 70 360 195">
          <path
            className="lt"
            d="M504 116C600 125 660 170 680 260C560 250 510 190 504 116Z"
          />
          <path
            className="lt"
            d="M856 116C760 125 700 170 680 260C800 250 850 190 856 116Z"
          />
          <path
            className="bl"
            d="M556 120C640 150 680 200 680 260C600 245 550 190 556 120Z"
          />
          <path
            className="bl"
            d="M804 120C720 150 680 200 680 260C760 245 810 190 804 120Z"
          />
          <path
            className="gd"
            d="M680 76C700 120 705 150 696 170C692 200 684 230 680 260C676 230 668 200 664 170C655 150 660 120 680 76Z"
          />
        </symbol>
      </svg>

      <header className="site">
        <div className="bar">
          <Link
            className="logo"
            href="/"
            aria-label="VedaVerba, words of wisdom"
            onClick={() => handleSameRouteClick("/")}
          >
            <svg viewBox="0 0 360 195" aria-hidden="true">
              <use href="#lotus" />
            </svg>
            <span>
              <span className="w">
                <i>veda</i>
                <b>verba</b>
              </span>
              <small>Words of wisdom</small>
            </span>
          </Link>

          <button
            type="button"
            className="menu"
            aria-expanded={menuOpen ? "true" : "false"}
            aria-controls="nav"
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="nav" aria-label="Main" className={menuOpen ? "open" : undefined}>
            <Link
              href="/"
              className={pathname === "/" ? "on" : undefined}
              onClick={() => handleSameRouteClick("/")}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={pathname === "/about" ? "on" : undefined}
              onClick={() => handleSameRouteClick("/about")}
            >
              About
            </Link>
            <Link
              href="/courses"
              className={pathname === "/courses" ? "on" : undefined}
              onClick={() => handleSameRouteClick("/courses")}
            >
              Courses
            </Link>
            <Link
              href="/reviews"
              className={pathname === "/reviews" ? "on" : undefined}
              onClick={() => handleSameRouteClick("/reviews")}
            >
              Reviews
            </Link>
            <Link
              className={`cta${pathname === "/level" ? " on" : ""}`}
              href="/level"
              onClick={() => handleSameRouteClick("/level")}
            >
              Check my level
            </Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="ftr-top">
            <div className="ftr-intro">
              <Link
                className="ftr-mark"
                href="/"
                aria-label="VedaVerba home"
                onClick={() => handleSameRouteClick("/")}
              >
                <svg viewBox="0 0 360 195" aria-hidden="true">
                  <use href="#lotus" />
                </svg>
              </Link>
              <p className="ftr-desc">
                Fun, interactive online French classes for learners who sing,
                act, play and speak their way to fluency.
              </p>
            </div>

            <div className="ftr-cols">
              <div className="ftr-col">
                <h3>Courses</h3>
                <ul className="ftr-links">
                  <li>
                    <Link href="/courses#courselist">Beginner A1–B2</Link>
                  </li>
                  <li>
                    <Link href="/courses#exams">TEF Canada</Link>
                  </li>
                  <li>
                    <Link href="/courses#exams">TCF Canada</Link>
                  </li>
                  <li>
                    <Link href="/courses#exams">DELF A1–B2</Link>
                  </li>
                  <li>
                    <Link href="/courses#personalised">1:1 Coaching</Link>
                  </li>
                </ul>
              </div>

              <div className="ftr-col">
                <h3>Academy</h3>
                <ul className="ftr-links">
                  <li>
                    <Link href="/" onClick={() => handleSameRouteClick("/")}>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      onClick={() => handleSameRouteClick("/about")}
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/about#teacher">Meet Your Teacher</Link>
                  </li>
                  <li>
                    <Link
                      href="/reviews"
                      onClick={() => handleSameRouteClick("/reviews")}
                    >
                      Reviews
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="ftr-col">
                <h3>Support</h3>
                <ul className="ftr-links">
                  <li>
                    <Link
                      href="/level"
                      onClick={() => handleSameRouteClick("/level")}
                    >
                      Check My Level
                    </Link>
                  </li>
                  <li>
                    <a
                      href={WHATSAPP_FREE_DEMO}
                      target="_blank"
                      rel="noopener"
                    >
                      Free Demo Class
                    </a>
                  </li>
                  <li>
                    <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
                  </li>
                  <li>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </li>
                </ul>
              </div>

              <div className="ftr-col">
                <h3>Follow Us</h3>
                <div className="socials ftr-socials" data-s>
                  <SocialLinks includeWhatsApp />
                </div>
                <p className="ftr-community-note">
                  Live batches &amp; 1:1 classes · Notes &amp; online library
                  included
                </p>
              </div>
            </div>
          </div>

          <div className="ftr-mega" aria-hidden="true">
            <svg viewBox="0 0 360 195">
              <use href="#lotus" />
            </svg>
            <div className="ftr-mega-word">
              <i>VEDA</i>
              <b>VERBA</b>
            </div>
          </div>

          <div className="ftr-bottom">
            <p>© 2026 VEDAVERBA. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <div className="fab">
        <a
          className="wa"
          href={WHATSAPP_GENERAL}
          target="_blank"
          rel="noopener"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.04 2a9.92 9.92 0 0 0-8.49 15.05L2.5 21.5l4.59-1.02A9.93 9.93 0 1 0 12.04 2Zm5.79 14.02c-.24.69-1.42 1.32-1.97 1.4-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.39Z"
            />
          </svg>
          WhatsApp
        </a>
        <a className="cl" href={PHONE_TEL}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.2c1.1.4 2.3.6 3.6.6a1 1 0 011 1V20a1 1 0 01-1 1C10.6 21 3 13.4 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.3.2 2.5.6 3.6a1 1 0 01-.2 1z" />
          </svg>
          Call
        </a>
      </div>
    </>
  );
}
