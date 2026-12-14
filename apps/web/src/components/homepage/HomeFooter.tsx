import { Link } from "react-router-dom";
import { useT } from "@/lib/hooks";
import { cloudOn } from "@/lib/cloud";
import { scrollToId } from "./ui";

/** Footer. Social links are left out until real SAT1600 profiles exist; there is no separate cookie policy yet
 *  (the Privacy Policy covers browser storage). */
export function HomeFooter() {
  const { t, lang } = useT();
  const year = new Date().getFullYear();
  const a = "text-[15px] text-white/75 no-underline transition hover:text-white";
  const btn = "text-left text-[15px] text-white/75 transition hover:text-white";
  return (
    <footer className="bg-[#032a1c] text-white">
      <div className="container grid gap-10 py-16 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Link to="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2 font-display text-[22px] font-extrabold text-white no-underline">
            <img src="./assets/logo.webp" alt="" width={38} height={38} className="size-[38px]" />SAT1600
          </Link>
          <p className="mt-4 max-w-xs text-pretty text-sm text-white/70">{t("hp_foot_desc")}</p>
          <p className="mt-4 font-display font-bold text-[#8FE3B8]">{t("hp_tagline")}</p>
        </div>
        <nav aria-labelledby="f-product">
          <h2 id="f-product" className="text-sm font-bold uppercase tracking-wider text-gold">{t("hp_foot_product")}</h2>
          <ul className="mt-4 grid gap-2.5">
            <li><Link className={a} to="/learn">SAT</Link></li>
            <li><Link className={a} to="/ielts">IELTS</Link></li>
            <li><button type="button" className={btn} onClick={() => scrollToId("english")}>{t("hp_eng_t")}</button></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-learning">
          <h2 id="f-learning" className="text-sm font-bold uppercase tracking-wider text-gold">{t("hp_foot_learning")}</h2>
          <ul className="mt-4 grid gap-2.5">
            <li><Link className={a} to="/practice?view=bank">{t("hp_foot_bank")}</Link></li>
            <li><Link className={a} to="/mock-tests">{t("hp_foot_mocks")}</Link></li>
            <li><Link className={a} to="/ai-practice">{t("hp_foot_ai")}</Link></li>
            <li><Link className={a} to="/learn">{t("hp_foot_resources")}</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-company">
          <h2 id="f-company" className="text-sm font-bold uppercase tracking-wider text-gold">{t("hp_foot_company")}</h2>
          <ul className="mt-4 grid gap-2.5">
            <li><button type="button" className={btn} onClick={() => scrollToId("why")}>{t("hp_foot_about")}</button></li>
            <li><Link className={a} to="/help">{t("hp_foot_contact")}</Link></li>
            <li><Link className={a} to="/help">{t("hp_foot_help")}</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-legal">
          <h2 id="f-legal" className="text-sm font-bold uppercase tracking-wider text-gold">{t("hp_foot_legal")}</h2>
          <ul className="mt-4 grid gap-2.5">
            <li><a className={a} href={`privacy.html#${lang}`}>{t("legal_privacy")}</a></li>
            <li><a className={a} href={`terms.html#${lang}`}>{t("legal_terms")}</a></li>
            {!cloudOn && <li><Link className={a} to="/screens">Screens</Link></li>}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-xs text-white/55">
          <p>© {year} SAT1600. {t("hp_foot_rights")}</p>
          <p>{t("tm")} {t("hp_foot_ielts_tm")}</p>
        </div>
      </div>
    </footer>
  );
}
