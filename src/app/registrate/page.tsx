import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { getDict } from "@/lib/lang";
import { joinWaitlist } from "./actions";

export const metadata: Metadata = { title: "Regístrate · Lapticon" };

export default async function WaitlistPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { t, lang } = await getDict();
  const sp = await searchParams;
  const ok = sp.ok === "1";
  return (
    <>
      <SiteHeader t={t} lang={lang} signedIn={false} />
      <main className="wl">
        <div className="wrap wl-grid">
          <div className="wl-copy">
            <p className="eyebrow">{t.wl_eyebrow}</p>
            <h1 className="wl-t">{t.wl_title}</h1>
            <p className="wl-lead">{t.wl_lead}</p>
            <ol className="wl-steps">
              <li><b>1</b><span>{t.wl_p1}</span></li>
              <li><b>2</b><span>{t.wl_p2}</span></li>
              <li><b>3</b><span>{t.wl_p3}</span></li>
            </ol>
          </div>

          {ok ? (
            <div className="card wl-card wl-ok" role="status">
              <span className="wl-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h2>{t.wl_ok_t}</h2>
              <p>{t.wl_ok}</p>
              <Link className="btn btn-ghost" href="/">{t.wl_back}</Link>
            </div>
          ) : (
            <form action={joinWaitlist} className="card wl-card stack">
              <h2>{t.wl_form_t}</h2>
              {sp.error && <p className="error">{t.wl_err}</p>}
              <label className="field" htmlFor="nombre">{t.wl_name}
                <input id="nombre" name="nombre" autoComplete="name" maxLength={120} />
              </label>
              <label className="field" htmlFor="email">{t.wl_email}
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required />
              </label>
              <label className="field" htmlFor="rol">{t.wl_role}
                <select id="rol" name="rol" defaultValue="both">
                  <option value="send">{t.wl_role_send}</option>
                  <option value="travel">{t.wl_role_travel}</option>
                  <option value="both">{t.wl_role_both}</option>
                </select>
              </label>
              <button className="btn btn-main wl-btn" type="submit">{t.wl_btn}</button>
              <p className="hint">{t.wl_privacy}</p>
            </form>
          )}
        </div>
      </main>
      <SiteFooter t={t} />
    </>
  );
}
