import Link from "next/link";
import { LangToggle } from "./LangToggle";
import type { Dict, Lang } from "@/lib/i18n";

/** The app is not open yet: login and sign-up are hidden; the header offers the waitlist. */
export function SiteHeader({ t, lang, signedIn, landing = false, current }: { t: Dict; lang: Lang; signedIn: boolean; landing?: boolean; current?: "login" | "signup" }) {
  return (
    <header>
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="Lapticon">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Lapticon" width={600} height={477} />
        </Link>
        {landing ? (
          <nav aria-label={t.nav_how}>
            <a href="#como">{t.nav_how}</a>
            <a href="#que">{t.nav_what}</a>
            <a href="#confianza">{t.nav_trust}</a>
            <a href="#faq">{t.nav_faq}</a>
          </nav>
        ) : (
          <span style={{ marginLeft: "auto" }} />
        )}
        <LangToggle lang={lang} />
        {/* the app is not open yet: one button to the waitlist instead of log in / sign up */}
        <Link className="btn btn-main btn-sm" href="/registrate">{t.wl_nav}</Link>
      </div>
    </header>
  );
}

export function SiteFooter({ t }: { t: Dict }) {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Lapticon" width={600} height={477} />
            <p>{t.foot_tag}</p>
          </div>
          <div>
            <h4>{t.foot_explore}</h4>
            <a href="/#como">{t.nav_how}</a>
            <a href="/#que">{t.nav_what}</a>
            <a href="/#faq">{t.nav_faq}</a>
          </div>
          <div>
            <h4>{t.foot_account}</h4>
            <Link href="/registrate">{t.wl_nav}</Link>
          </div>
          <div>
            <h4>{t.foot_follow}</h4>
            <a href="https://instagram.com/lapticon" target="_blank" rel="noopener noreferrer">Instagram @lapticon</a>
          </div>
        </div>
        <div className="foot-legal">
          <p>{t.foot_route} · {t.foot_rights}</p>
          <p>{t.foot_legal}</p>
        </div>
      </div>
    </footer>
  );
}
