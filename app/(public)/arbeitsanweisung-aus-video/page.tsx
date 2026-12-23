import type { Metadata } from "next";
import Link from "next/link";

import { SchrittFilm } from "@/app/components/home/schritt-film";
import { BODY, SECTION } from "@/app/components/type";
import { metadataAt } from "@/app/md/pages";
import { getLocale } from "@/utils/locale-server";

import { T as HOME } from "../copy";
import { PATH, T } from "./copy";

export async function generateMetadata(): Promise<Metadata> {
  return metadataAt(PATH, await getLocale());
}

// The guide (2026-12-23): one page for one question, how a video becomes a
// work instruction, for readers who arrive from a search engine or an
// assistant and do not know Raban. The answer stands first, then the same film
// as on the home page as the example, then the steps.
const WRAP = "mx-auto w-full max-w-[1360px] px-[var(--inset)]";

export default async function GuidePage() {
  const locale = await getLocale();
  const t = T[locale];
  return (
    <main className="bg-paper text-ink">
      <section className={`${WRAP} pb-20 pt-[calc(var(--nav-h)+36px)] md:pb-28 md:pt-[calc(var(--nav-h)+56px)]`}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h1 className="text-[clamp(36px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.025em] text-balance">{t.h1}</h1>
          <p className="max-w-[52ch] text-[18px] leading-[1.45] md:text-[20px]">{t.answer}</p>
        </div>
        <div className="mt-8 md:mt-11">
          <SchrittFilm {...HOME[locale].film} />
        </div>
      </section>

      <section className="bg-cabinet">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={SECTION}>{t.how}</h2>
          <ol className="mt-12 grid gap-9 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3">
            {t.steps.map(([name, text], i) => (
              <li key={name} className="border-t-2 border-ink pt-5">
                <h3 className="text-[24px] font-medium leading-tight md:text-[28px]">
                  <span className="mr-2.5 tabular-nums text-reseda">{i + 1}</span>
                  {name}
                </h3>
                <p className={`${BODY} mt-2 max-w-[38ch] leading-[1.45]`}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${WRAP} grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <h2 className={`${SECTION} max-w-[12ch]`}>{t.care}</h2>
        <dl className="space-y-9">
          {t.points.map(([name, text]) => (
            <div key={name}>
              <dt className="text-[21px] font-medium leading-snug md:text-[24px]">{name}</dt>
              <dd className={`${BODY} mt-1.5 max-w-[60ch] leading-[1.45]`}>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${WRAP} grid gap-14 pb-20 md:pb-32 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-0.02em] md:text-[44px]">{t.compare}</h2>
          <p className={`${BODY} mt-5 max-w-[52ch] leading-[1.45]`}>{t.compareText}</p>
        </div>
        <div>
          <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-0.02em] md:text-[44px]">{t.raban}</h2>
          <p className={`${BODY} mt-5 max-w-[52ch] leading-[1.45]`}>{t.rabanText}</p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-[52px] items-center rounded-[10px] bg-reseda px-6 text-[18px] font-medium text-hero no-underline hover:bg-slab"
          >
            {t.cta}
          </Link>
          <p className="mt-8 text-[15px]">{t.by}</p>
        </div>
      </section>
    </main>
  );
}
