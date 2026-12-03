"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MaskedTextReveal } from "@/components/animation/MaskedTextReveal";
import { ScrollParallax } from "@/components/animation/ScrollParallax";
import { leetcode, type Calendar, type GithubActivity } from "@/config/coding";
import { PROJECT_CATALOG } from "@/config/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./CodingSection.css";

const caption = "font-mono text-xs tracking-wide text-ink-secondary";
const subheading = "font-display text-xl font-medium tracking-tight sm:text-2xl";
const projectRepoUrls = new Set(PROJECT_CATALOG.map(project => project.githubUrl?.toLowerCase().replace(/\/$/, "")));
const totalSolved = leetcode.solved.reduce((sum, row) => sum + row.count, 0);

function Count({ value }: { value: number }) {
  return <span className="tabular-nums"><span className="sr-only">{value}</span><span aria-hidden="true" data-count={value}>{value}</span></span>;
}

function Heatmap({ calendar }: { calendar: Calendar }) {
  return <figure className="mt-5 rounded-md border border-hairline-strong bg-surface px-3 py-4 sm:px-5">
    <figcaption className={caption}>Contributions in the last year</figcaption>
    <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable contribution calendar">
      <div className="coding-calendar">
        <div className="coding-week" aria-hidden="true">
          {["Mon", "Wed", "Fri"].map((day, i) => <small key={day} style={{ gridRow: 3 + 2 * i }}>{day}</small>)}
        </div>
        {calendar.weeks.map(({ contributionDays }, index) => {
          const first = contributionDays[0].date;
          const month = first.slice(0, 7);
          const label = month !== calendar.weeks[index - 1]?.contributionDays[0].date.slice(0, 7);
          return <div key={first} className="coding-week" data-week>
            {label && <small aria-hidden="true">{new Date(first + "T12:00:00Z").toLocaleString("en-US", { month: "short", timeZone: "UTC" })}</small>}
            {contributionDays.map(day => <span key={day.date} data-level={day.contributionLevel} style={{ gridRow: day.weekday + 2 }}
              role="img" aria-label={day.date + ": " + day.contributionCount + " contributions"} title={day.date + ": " + day.contributionCount + " contributions"} />)}
          </div>;
        })}
      </div>
    </div>
    <div className="coding-legend" aria-hidden="true">Less {["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"].map(level => <i key={level} data-level={level} />)} More</div>
  </figure>;
}

function ProblemChart() {
  return <figure className="mt-6 flex flex-wrap items-center gap-8">
    <div className="relative grid size-40 place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
        {leetcode.solved.map((row, index) => {
          const share = 100 * row.count / totalSolved;
          const preceding = leetcode.solved.slice(0, index).reduce((sum, item) => sum + item.count, 0);
          const start = 100 * preceding / totalSolved;
          return <circle key={row.difficulty} cx="60" cy="60" r="53" fill="none" strokeWidth="5" stroke={row.color}
            pathLength="100" data-arc={share - 1} strokeDasharray={`${share - 1} 100`} strokeDashoffset={-start} />;
        })}
      </svg>
      <div className="text-center"><strong className="block font-display text-3xl"><Count value={totalSolved} /></strong><span className={caption}>Solved</span></div>
    </div>
    <figcaption><dl className="grid gap-3">{leetcode.solved.map(row => <div className="flex min-w-36 items-center justify-between gap-6" key={row.difficulty}>
      <dt><i className="mr-2 inline-block size-2 rounded-full" style={{ background: row.color }} />{row.difficulty}</dt><dd><Count value={row.count} /></dd>
    </div>)}</dl></figcaption>
  </figure>;
}

export function CodingSection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [activity, setActivity] = useState<GithubActivity | undefined>();
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/coding", { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error("Unavailable");
      return response.json();
    }).then(data => { if (!controller.signal.aborted) setActivity(data); }).catch(() => {
      if (!controller.signal.aborted) setActivity({ calendar: null, repositories: null });
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (reduced || !root.current) return;
      const trigger = (element: Element) => ({ trigger: element, start: "top 94%", toggleActions: "play none none reverse" });
      for (const el of root.current.querySelectorAll<HTMLElement>("[data-count]")) {
        gsap.fromTo(el, { textContent: 0 }, { textContent: Number(el.dataset.count), snap: { textContent: 1 },
          duration: 0.9, scrollTrigger: trigger(el) });
      }
      const weeks = root.current.querySelectorAll("[data-week]");
      if (weeks.length) gsap.from(weeks, { opacity: 0, y: 3, stagger: 0.012, duration: 0.3, scrollTrigger: trigger(weeks[0]) });
      for (const arc of root.current.querySelectorAll<SVGCircleElement>("[data-arc]")) {
        gsap.fromTo(arc, { attr: { "stroke-dasharray": "0 100" } }, { attr: { "stroke-dasharray": arc.dataset.arc + " 100" },
          duration: 1, scrollTrigger: trigger(arc.closest("svg")!) });
      }
      const badges = root.current.querySelectorAll("[data-badge]");
      gsap.from(badges, { opacity: 0, y: 8, rotateX: -12, transformPerspective: 650, duration: 0.45, stagger: 0.045, scrollTrigger: trigger(badges[0]) });
    }, root);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activity, reduced]);

  const repos = activity?.repositories;
  const selected = repos?.value.selected.filter(repo => !projectRepoUrls.has(("https://github.com/devansh-g10/" + repo.name).toLowerCase())) ?? [];
  const calendar = activity?.calendar;
  return <ChapterSection id="coding" ariaLabel="Coding journey" chapterIndex={6}
    className="relative mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
    <div ref={root} className="mx-auto max-w-5xl text-ink">
      <ScrollParallax speed={-10}><p className={caption}>06 / CODING JOURNEY</p></ScrollParallax>
      <MaskedTextReveal lines={["Consistency builds mastery."]} scrub className="mt-5 mb-12 font-display text-[clamp(1.85rem,5.5vw,5rem)] leading-tight tracking-[-0.04em]" />
      <section className="border-t border-hairline-strong py-8">
        <h3 className={subheading}>GitHub</h3>
        {calendar ? <Heatmap calendar={calendar.value} /> : <p className={caption + " mt-4"}>{activity ? "Contribution calendar unavailable." : "Loading GitHub activity…"}</p>}
        {calendar?.stale && <p className={caption}>Calendar cached on {calendar.updated.slice(0, 10)}</p>}
        <dl className="my-6 flex flex-wrap gap-x-10 gap-y-5">
          {([[repos?.value.count, "Public repositories"], [calendar?.value.totalContributions, "Contributions in the last year"], [repos?.value.stars, "Stars received"]] as const)
            .map(([value, label]) => value != null && <div key={label} className="flex flex-col-reverse gap-1"><dt className={caption}>{label}</dt><dd className="font-display text-2xl"><Count value={value} /></dd></div>)}
        </dl>
        {repos?.stale && <p className={caption}>Repository statistics cached on {repos.updated.slice(0, 10)}</p>}
        {selected.length > 0 && <div><h4 className="mb-3 font-semibold">Selected open-source repositories</h4>
          <ul className="grid gap-3 sm:grid-cols-2">{selected.map(repo => <li key={repo.name} className="min-w-0 rounded-md border border-hairline-strong bg-surface p-4">
            <a className="font-semibold break-words text-signal hover:underline" href={"https://github.com/devansh-g10/" + repo.name}>{repo.name}</a>
            {repo.description && <p className="mt-2 text-sm text-ink-secondary">{repo.description}</p>}
            <p className={caption + " mt-3"}>{repo.license}{repo.fork && " · Fork"}</p>
          </li>)}</ul></div>}
        {activity && !repos && <p className={caption}>Repository activity unavailable.</p>}
      </section>
      <section className="border-t border-hairline-strong py-8">
        <h3 className={subheading}>LeetCode</h3>
        <p className={caption + " mt-2"}>Last updated <time dateTime={leetcode.updated}>{leetcode.updated}</time></p>
        <ProblemChart />
        <p className="mt-7"><strong className="font-display text-xl"><Count value={Math.round(leetcode.rating)} /></strong> contest rating <span className={caption}>· {leetcode.contests} contests attended</span></p>
        <h4 className="mt-6 mb-3 font-semibold">Badges &amp; achievements</h4>
        <ul className="flex flex-wrap gap-2">{leetcode.badges.map(badge => <li key={badge} data-badge className="rounded-md border border-hairline-strong bg-surface px-3 py-2 text-sm">{badge}</li>)}</ul>
      </section>
    </div>
  </ChapterSection>;
}
