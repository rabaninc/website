import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { metadataAt } from "@/app/md/pages";
import johannes from "@/public/team/johannes.jpg";
import simon from "@/public/team/simon.jpg";
import type { Locale } from "@/utils/locale";
import { getLocale } from "@/utils/locale-server";
import { ORIGIN } from "@/utils/markdown";

import { SchrittFilm } from "../components/home/schritt-film";
import { WINDOWS } from "../components/home/window/content";
import { CheckScene, FollowScene, RecordScene } from "../components/home/window/scenes";
import { BODY, SECTION } from "../components/type";
import { PREVIEW } from "../preview";
import { PATH as GUIDE } from "./arbeitsanweisung-aus-video/copy";
import { T } from "./copy";

// The tab and search results name the page (app/md/pages.ts).
export async function generateMetadata(): Promise<Metadata> {
  return metadataAt("/", await getLocale());
}

/** schema.org's Organization, only what the pages say in words too. */
function organization(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${ORIGIN}/#organization`,
    name: "Raban",
    legalName: "Raban GbR",
    url: ORIGIN,
    logo: `${ORIGIN}/icon1.png`,
    description: PREVIEW[locale].description,
    email: "humans@raban.ai",
    address: { "@type": "PostalAddress", addressLocality: "Heilbronn", addressCountry: "DE" },
    founder: T[locale].team.people.map((name) => ({ "@type": "Person", name })),
    sameAs: ["https://www.linkedin.com/company/raban-ai"],
  };
}

// The home page (rebuild of 2026-12-22): what Raban does in one line, a real
// task running in its steps, the moment it is for, the app in three rows, how
// a firm starts, who is behind it, and what the works council asks.
// The words are in ./copy.ts, which also writes them as Markdown for the
// agent view.

const WRAP = "mx-auto w-full max-w-[1360px] px-[var(--inset)]";

/** The one thing to do on this page. */
function Cta({ label, onDark = false }: { label: string; onDark?: boolean }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex min-h-[52px] items-center rounded-[10px] px-6 text-[18px] font-medium no-underline ${
        onDark ? "bg-paper text-ink hover:bg-hero" : "bg-reseda text-hero hover:bg-slab"
      }`}
    >
      {label}
    </Link>
  );
}

const SCENES = { record: RecordScene, check: CheckScene, follow: FollowScene } as const;
const FACES = [simon, johannes];

export default async function HomePage() {
  const locale = await getLocale();
  const t = T[locale];

  return (
    <main className="bg-paper text-ink">
      {/* Who Raban is, for machines: the name alone also belongs to a person,
          a place and other firms. „<“ escaped, as Next asks for inline JSON. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization(locale)).replace(/</g, "\\u003c") }}
      />
      <section className={`${WRAP} pb-20 pt-[calc(var(--nav-h)+36px)] md:pb-28 md:pt-[calc(var(--nav-h)+56px)]`}>
        <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-20">
          <h1 className="whitespace-pre-line text-[clamp(38px,4.6vw,68px)] font-medium leading-[1] tracking-[-0.025em]">
            {t.lede}
          </h1>
          <div>
            <p className="max-w-[46ch] text-[18px] leading-[1.4] md:text-[20px]">{t.deck}</p>
            <div className="mt-6">
              <Cta label={t.cta} />
            </div>
          </div>
        </div>
        <div className="mt-8 md:mt-11">
          <SchrittFilm {...t.film} />
        </div>
      </section>

      {/* The moment Raban is for, on the green of the machine itself. */}
      <section className="bg-reseda text-hero">
        <div className={`${WRAP} py-20 md:py-32`}>
          <h2 className="max-w-[22ch] whitespace-pre-line text-[clamp(38px,7.2vw,108px)] font-medium leading-[0.98] tracking-[-0.03em] text-balance">
            {t.why.display}
          </h2>
          <dl className="mt-14 grid gap-9 md:mt-24 md:grid-cols-3 md:gap-12">
            {t.why.cases.map(([label, text]) => (
              <div key={label}>
                <dt className="text-[24px] font-medium leading-tight md:text-[28px]">{label}</dt>
                <dd className="mt-2 max-w-[30ch] text-[18px] leading-[1.4]">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The app in three rows: text narrow, the window large. */}
      <section id="so-funktioniert-es" className={`${WRAP} scroll-mt-[var(--nav-h)] py-20 md:py-32`}>
        <h2 className={SECTION}>{t.how}</h2>
        <ol className="mt-12 space-y-20 md:mt-20 md:space-y-28">
          {t.rows.map((row, i) => {
            const Scene = SCENES[row.scene];
            return (
              <li key={row.title} className="grid items-center gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                <div>
                  <h3 className="text-[30px] font-medium leading-[1.08] tracking-[-0.015em] md:text-[38px]">
                    <span className="mr-3 tabular-nums text-reseda">{i + 1}</span>
                    {row.title}
                  </h3>
                  <p className={`${BODY} mt-4 max-w-[42ch] leading-[1.45]`}>{row.body}</p>
                </div>
                <Scene c={WINDOWS[locale]} label={row.alt} />
              </li>
            );
          })}
        </ol>
        <p className="mt-16 text-[18px] md:mt-24 md:text-[20px]">
          <Link href={GUIDE} className="font-medium text-reseda underline underline-offset-4 hover:text-slab">
            {t.guide}
          </Link>
        </p>
      </section>

      {/* How a firm starts, and what it costs. */}
      <section className="bg-cabinet">
        <div className={`${WRAP} py-20 md:py-28`}>
          <h2 className={SECTION}>{t.start.title}</h2>
          <ol className="mt-12 grid gap-9 md:mt-16 md:grid-cols-3 md:gap-12">
            {t.start.steps.map(([label, text]) => (
              <li key={label} className="border-t-2 border-ink pt-5">
                <h3 className="text-[24px] font-medium leading-tight md:text-[28px]">{label}</h3>
                <p className={`${BODY} mt-2 max-w-[30ch] leading-[1.45]`}>{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-[34ch] text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-balance md:mt-20 md:text-[36px]">
            {t.start.price}
          </p>
        </div>
      </section>

      {/* Who is behind it. */}
      <section className={`${WRAP} grid gap-10 py-20 md:py-32 lg:grid-cols-2 lg:items-center lg:gap-20`}>
        <div>
          <h2 className={`${SECTION} max-w-[12ch]`}>{t.team.title}</h2>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-[1.45] md:text-[20px]">{t.team.body}</p>
          <div className="mt-8">
            <Cta label={t.cta} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {t.team.people.map((name, i) => (
            <figure key={name}>
              <Image
                src={FACES[i]}
                alt=""
                sizes="(min-width: 1024px) 310px, 45vw"
                placeholder="blur"
                className="aspect-square w-full rounded-[14px] object-cover"
              />
              <figcaption className="mt-3 text-[18px] font-medium">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`${WRAP} grid gap-10 pb-20 md:pb-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <h2 className="max-w-[16ch] text-[32px] font-medium leading-[1.08] tracking-[-0.02em] text-balance md:text-[44px]">{t.trust.title}</h2>
        <dl className="space-y-9">
          {t.faq.map(({ q, a }) => (
            <div key={q}>
              <dt className="text-[21px] font-medium leading-snug md:text-[24px]">{q}</dt>
              <dd className={`${BODY} mt-1.5 max-w-[60ch] leading-[1.45]`}>{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
