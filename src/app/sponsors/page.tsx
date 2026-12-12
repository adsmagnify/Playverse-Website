"use client";

import { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero, PageRule, PageSection } from "@/components/PageLayout";
import {
  GlitchTitle,
  MagneticButton,
  Marquee,
  SplitStat,
} from "@/components/PlayVerseUI";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import {
  sponsorContact,
  sponsorsHeroImage,
  sponsorship,
} from "@/data/content";

const accents = ["cyan", "magenta", "lime"] as const;
const accentText = {
  cyan: "text-cyan",
  magenta: "text-magenta",
  lime: "text-lime",
} as const;
const accentBorder = {
  cyan: "border-cyan/30 text-cyan",
  magenta: "border-magenta/30 text-magenta",
  lime: "border-lime/30 text-lime",
} as const;

function SectionHeading({
  eyebrow,
  title,
  accent,
  copy,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: string;
  copy?: string;
}) {
  return (
    <Reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-5xl tracking-[0.06em] md:text-6xl">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-cyan">{accent}</span>
          </>
        ) : null}
      </h2>
      {copy ? (
        <p className="mt-5 max-w-2xl text-sm leading-7 text-ghost-dim md:text-base">
          {copy}
        </p>
      ) : null}
    </Reveal>
  );
}

function FinePrint({ children }: { children: ReactNode }) {
  return (
    <p className="mt-8 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-ghost-dim/80">
      {children}
    </p>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm text-ghost-dim">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-lime"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SponsorsPage() {
  const [titleTier, ...otherTiers] = sponsorship.tiers;

  return (
    <main className="bg-void text-ghost">
      <Header />

      <PageHero
        badge={sponsorship.hero.badge}
        image={sponsorsHeroImage}
        imagePosition="38% 50%"
        description={sponsorship.hero.description}
        heading={
          <>
            <GlitchTitle text="Sponsor" />
            <br />
            <span className="text-lime">the universe</span>
          </>
        }
      />

      <Marquee items={sponsorship.marquee} fast />
      <PageRule />

      {/* AT A GLANCE */}
      <PageSection>
        <SectionHeading
          eyebrow="Edition 1 at a glance"
          title="A record-setting"
          accent="gaming universe"
          copy={sponsorship.glance.copy}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sponsorship.glance.stats.map((s) => (
            <SplitStat
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
            />
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="pv-card pv-card--lime mt-10 bg-void-2/60 p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
              Our USP
            </p>
            <p className="mt-3 font-display text-3xl tracking-[0.05em] md:text-4xl">
              {sponsorship.glance.record}
            </p>
          </div>
        </Reveal>
        <FinePrint>{sponsorship.glance.note}</FinePrint>
      </PageSection>

      {/* THE OPPORTUNITY */}
      <PageSection variant="alt">
        <SectionHeading
          eyebrow="The opportunity"
          title="A market built"
          accent="around play"
          copy="India plays. Your brand can too. Turn gaming culture into product experiences and measurable action."
        />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {sponsorship.market.stats.map((s, i) => (
            <StaggerItem key={s.label}>
              <div
                className={`pv-card pv-card--${accents[i % 3]} h-full bg-void/60 p-7`}
              >
                <p
                  className={`font-display text-6xl tracking-wide md:text-7xl ${
                    accentText[accents[i % 3]]
                  }`}
                >
                  {s.value}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ghost">
                  {s.label}
                </p>
                <p className="mt-3 text-sm text-ghost-dim">{s.copy}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FinePrint>{sponsorship.market.source}</FinePrint>
      </PageSection>

      {/* YOUR REACH */}
      <PageSection>
        <SectionHeading
          eyebrow="Your reach"
          title="In front of"
          accent="India's youth"
          copy="Visitors do not just see your name. They see, try and remember your product."
        />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {sponsorship.reach.map((r, i) => (
            <StaggerItem key={r.title}>
              <div
                className={`pv-card pv-card--${accents[i % 3]} h-full bg-void-2/60 p-7`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost-dim">
                  0{i + 1}
                </p>
                <h3 className="mt-2 font-display text-4xl tracking-[0.05em]">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm text-ghost-dim">{r.copy}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {sponsorship.audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="h-full border border-line bg-void-2/60 p-7">
                <p
                  className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
                    i === 0 ? "text-cyan" : "text-magenta"
                  }`}
                >
                  {a.tag}
                </p>
                <h3 className="mt-2 font-display text-4xl tracking-[0.05em]">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm text-ghost-dim">{a.copy}</p>
                <p className="mt-4 text-sm text-ghost">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">
                    Brand fit ·{" "}
                  </span>
                  {a.fit}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.22em] text-ghost-dim">
            Delhi NCR draws from seven states
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {sponsorship.states.map((state) => (
              <li
                key={state}
                className="border border-cyan/30 bg-void-2/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan"
              >
                {state}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageSection>

      {/* PARTNERSHIP LEVELS */}
      <PageSection variant="alt">
        <SectionHeading
          eyebrow="Partnership levels"
          title="Ways to join"
          accent="Asaiverse"
          copy="The Title Sponsor leads, with presence in all nine zones. Every other partner joins below the title with a clear role."
        />

        <Reveal delay={0.08}>
          <div className="pv-card pv-card--lime relative mt-12 bg-void/70 p-7 md:p-10">
            <div className="rgb-border absolute inset-0 -z-10 opacity-40" />
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
                  {titleTier.name}
                </p>
                <p className="mt-3 font-display text-7xl tracking-wide md:text-8xl">
                  {titleTier.price}
                  <span className="ml-3 font-mono text-sm tracking-[0.16em] text-ghost-dim">
                    {titleTier.unit}
                  </span>
                </p>
                <p className="mt-3 font-display text-2xl tracking-[0.05em] text-ghost">
                  {titleTier.tagline}
                </p>
                <p className="mt-4 max-w-md text-sm leading-7 text-ghost-dim">
                  {titleTier.copy}
                </p>
              </div>
              <div>
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ghost-dim">
                  Title Sponsor gets
                </p>
                <Bullets items={titleTier.includes ?? []} />
              </div>
            </div>
          </div>
        </Reveal>

        <Stagger className="mt-4 grid gap-4 lg:grid-cols-3">
          {otherTiers.map((tier) => (
            <StaggerItem key={tier.id} className="h-full">
              <div
                className={`pv-card pv-card--${tier.accent} flex h-full flex-col bg-void/60 p-7`}
              >
                <p
                  className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
                    accentText[tier.accent]
                  }`}
                >
                  {tier.name}
                </p>
                <p className="mt-3 font-display text-5xl tracking-wide">
                  {tier.price}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ghost-dim">
                  {tier.unit}
                </p>
                <p className="mt-4 font-display text-2xl tracking-[0.05em]">
                  {tier.tagline}
                </p>
                <p className="mt-2 text-sm text-ghost-dim">{tier.copy}</p>
                {tier.chips ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {tier.chips.map((chip) => (
                      <li
                        key={chip}
                        className={`border bg-void-2/60 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
                          accentBorder[tier.accent]
                        }`}
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {tier.options ? (
                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {tier.options.map((o) => (
                      <li
                        key={o.label}
                        className="flex items-baseline justify-between gap-4 py-3 text-sm"
                      >
                        <span className="text-ghost-dim">{o.label}</span>
                        <span className="font-display text-xl tracking-wide text-ghost">
                          {o.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FinePrint>{sponsorship.tiersNote}</FinePrint>
      </PageSection>

      {/* TITLE SPONSOR DELIVERABLES */}
      <PageSection>
        <SectionHeading
          eyebrow="Title Sponsor deliverables"
          title="Seen everywhere"
          accent="the players are"
          copy="Engage, capture, prove: a complete, measurable presence at the venue, on stream, online and in the data."
        />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sponsorship.deliverables.map((d, i) => (
            <StaggerItem key={d.title} className="h-full">
              <div
                className={`pv-card pv-card--${accents[i % 3]} h-full bg-void-2/60 p-7`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ghost-dim">
                  0{i + 1}
                </p>
                <h3 className="mb-5 mt-2 font-display text-3xl tracking-[0.05em]">
                  {d.title}
                </h3>
                <Bullets items={d.items} />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FinePrint>{sponsorship.deliverablesNote}</FinePrint>
      </PageSection>

      {/* ACTIVATION BY CATEGORY */}
      <PageSection variant="alt">
        <SectionHeading
          eyebrow="Activation"
          title="Beyond visibility."
          accent="Drive action."
          copy="Activation ideas built around how each category wins with a young gaming audience."
        />
        <Stagger className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {sponsorship.activations.map((a, i) => (
            <StaggerItem key={a.title} className="h-full">
              <div className="h-full bg-void-2 p-7">
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                    accentText[accents[i % 3]]
                  }`}
                >
                  0{i + 1}
                </p>
                <h3 className="mt-2 font-display text-3xl tracking-[0.05em]">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm text-ghost-dim">{a.copy}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </PageSection>

      {/* LIVE + MEASUREMENT */}
      <PageSection>
        <SectionHeading
          eyebrow="Live esports · Measured results"
          title="Every match."
          accent="Live on YouTube."
          copy={sponsorship.live.copy}
        />
        <Reveal delay={0.08}>
          <ul className="mt-8 flex flex-wrap gap-3">
            {sponsorship.live.titles.map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 border border-magenta/40 bg-void-2/70 px-4 py-2.5"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-magenta" />
                <span className="font-display text-2xl tracking-[0.08em]">
                  {t}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-magenta">
                  Live
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Stagger className="mt-16 grid gap-4 md:grid-cols-3">
          {sponsorship.measurement.map((m, i) => (
            <StaggerItem key={m.phase} className="h-full">
              <div
                className={`pv-card pv-card--${accents[i % 3]} h-full bg-void-2/60 p-7`}
              >
                <p
                  className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
                    accentText[accents[i % 3]]
                  }`}
                >
                  {m.phase}
                </p>
                <h3 className="mb-5 mt-2 font-display text-3xl tracking-[0.05em]">
                  {m.title}
                </h3>
                <Bullets items={m.items} />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FinePrint>
          {sponsorship.live.note} Every result is reported with real numbers
          after the event.
        </FinePrint>
      </PageSection>

      {/* SEASON 1 */}
      <PageSection variant="alt">
        <SectionHeading
          eyebrow="Asaiverse Season 1"
          title="One universe."
          accent="Four cities."
          copy="Delhi is the launchpad. Online qualifiers and a national leaderboard keep the community active between every edition."
        />
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sponsorship.season.map((s, i) => (
            <StaggerItem key={s.city} className="h-full">
              <div
                className={`h-full border p-7 ${
                  i === 0
                    ? "border-lime/60 bg-lime/[0.06]"
                    : "border-line bg-void/60"
                }`}
              >
                <p
                  className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                    i === 0 ? "text-lime" : "text-ghost-dim"
                  }`}
                >
                  {s.when}
                </p>
                <h3 className="mt-2 font-display text-4xl tracking-[0.05em]">
                  {s.city}
                </h3>
                <p className="mt-2 text-sm text-ghost-dim">{s.region}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FinePrint>{sponsorship.seasonNote}</FinePrint>
      </PageSection>

      {/* GET STARTED + CONTACT */}
      <PageSection containerClassName="grid gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading
            eyebrow="How we get started"
            title="Let's build"
            accent="it together"
            copy={sponsorship.organiser}
          />
          <ol className="mt-10 space-y-3">
            {sponsorship.steps.map((step, i) => (
              <Reveal key={step} delay={i * 0.06}>
                <li className="flex items-center gap-5 border-t border-line pt-3">
                  <span
                    className={`font-display text-4xl ${accentText[accents[i % 3]]}`}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl tracking-[0.06em]">
                    {step}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <div className="pv-card pv-card--lime relative bg-void-2/90 p-7 md:p-10">
            <div className="rgb-border absolute inset-0 -z-10 opacity-40" />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
              {sponsorContact.label}
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-[0.06em] md:text-5xl">
              Talk sponsorship
            </h2>

            <div className="mt-8 space-y-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ghost-dim">
                  Email
                </p>
                <a
                  href={`mailto:${sponsorContact.email}`}
                  className="mt-2 block break-all font-display text-2xl tracking-[0.05em] hover:text-cyan"
                >
                  {sponsorContact.email}
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ghost-dim">
                  Phone
                </p>
                {sponsorContact.phones.map((p) => (
                  <a
                    key={p.href}
                    href={`tel:${p.href}`}
                    className="mt-2 block font-display text-2xl tracking-[0.05em] hover:text-magenta"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="/registration/sponsors" variant="solid">
                Send an enquiry
              </MagneticButton>
              <a href={`mailto:${sponsorContact.email}`} className="pv-btn">
                Email us
              </a>
            </div>
          </div>
        </Reveal>
      </PageSection>

      <Footer />
    </main>
  );
}
