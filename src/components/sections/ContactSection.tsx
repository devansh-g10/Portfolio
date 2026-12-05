"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import gsap from "gsap";
import { ChapterSection } from "@/components/animation/ChapterSection";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PERSONAL_PROFILE } from "@/config/profile";
import { PORTFOLIO_CHAPTERS } from "@/config/chapters";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { scrollToChapter } from "@/lib/scroll/scrollStore";
import { validateContact, type ContactErrors } from "@/lib/contact/validation";
import "./ContactSection.css";

function Icon({ copy = false }: { copy?: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{copy ? <><rect x="5" y="7" width="12" height="14" rx="1"/><path d="M9 7V3h12v14h-4"/></> : <><path d="M14 3h7v7M21 3 10 14"/><path d="M10 5H3v16h16v-7"/></>}</svg>;
}

export function ContactSection() {
  const layout = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const footer = useRef<HTMLElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const inFlight = useRef(false);
  const startedAt = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const chapterIndex = PORTFOLIO_CHAPTERS.findIndex(chapter => chapter.id === "contact");
  useScrollReveal(heading, { variant: "masked-line", childSelector: "h2", duration: 1 });
  useScrollReveal(form, { variant: "stagger-children", childSelector: ".contact-field, .contact-submit", stagger: 0.09 });
  useScrollReveal(footer, { y: 16 });

  useEffect(() => {
    startedAt.current = Date.now();
    const element = layout.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (element) element.dataset.visible = String(entry.isIntersecting);
    });
    if (element) observer.observe(element);
    return () => { observer.disconnect(); if (copyTimer.current) clearTimeout(copyTimer.current); };
  }, []);

  useEffect(() => {
    if (reduced || !statusRef.current || status === "idle") return;
    const tween = gsap.fromTo(statusRef.current, { y: 5, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 });
    return () => { tween.kill(); };
  }, [status, reduced]);

  const parallax = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse" || !orbit.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    orbit.current.style.setProperty("--orbit-x", `${(event.clientX - box.left - box.width / 2) * 0.012}px`);
    orbit.current.style.setProperty("--orbit-y", `${(event.clientY - box.top - box.height / 2) * 0.012}px`);
  };

  async function copyEmail() {
    try { await navigator.clipboard.writeText(PERSONAL_PROFILE.email); setCopied("Email copied."); }
    catch { setCopied("Select the email address to copy it."); }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(""), 3500);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const element = event.currentTarget;
    const data = Object.fromEntries(new FormData(element));
    const result = validateContact(data);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) {
      element.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${Object.keys(result.errors)[0]}"]`)?.focus();
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    setFeedback("Sending your message…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.fields, website: data.website, startedAt: startedAt.current }),
        signal: AbortSignal.timeout(25000),
      });
      const body = await response.json().catch(() => { throw new Error("Unable to send right now. Please retry or use direct email."); });
      if (!response.ok || !body.accepted || !body.id) throw new Error(body.error || "Unable to send right now. Please try again.");
      setStatus("success");
      setFeedback("Message sent. Thank you for reaching out.");
      element.reset();
      startedAt.current = Date.now();
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error && error.name !== "TimeoutError" ? error.message : "The request timed out. Please retry; duplicates are protected.");
    } finally { inFlight.current = false; }
  }

  return <ChapterSection id="contact" chapterIndex={chapterIndex} ariaLabel="07 Contact" className="contact-section" enablePerspectiveScrub={false}>
    <div ref={layout} className="contact-layout" onPointerMove={parallax} onPointerLeave={() => { orbit.current?.style.setProperty("--orbit-x", "0px"); orbit.current?.style.setProperty("--orbit-y", "0px"); }}>
      <div className="contact-intro">
        <div className="contact-index"><span>07 / CONTACT</span><i /></div>
        <div ref={heading} className="contact-heading"><h2>Contact Me<span>.</span></h2></div>
        <div className="contact-email-block">
          <div className="contact-email"><span>EMAIL</span><a href={`mailto:${PERSONAL_PROFILE.email}`}>{PERSONAL_PROFILE.email}</a></div>
          <div className="contact-actions">
            <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"><Icon copy /></button>
            <a href={`mailto:${PERSONAL_PROFILE.email}`} aria-label="Send a direct email" title="Send a direct email"><Icon /></a>
          </div>
        </div>
        <p className="contact-copy-status" role="status">{copied}</p>
        <div ref={orbit} className="contact-orbits" aria-hidden="true"><div className="contact-orbit"><i /></div><div className="contact-orbit contact-orbit-secondary"><i /></div></div>
      </div>
      <div className="contact-frame" data-state={status}>
        <span className="contact-frame-notch" aria-hidden="true" />
        <form ref={form} onSubmit={submit} onInput={() => { if (!inFlight.current) { setStatus("idle"); setFeedback(""); } }} noValidate aria-label="Contact form" aria-busy={status === "sending"}>
          <div className="contact-field-row">
            <div className="contact-field"><label htmlFor="contact-name">Full name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Full name" required minLength={2} maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} /><span id="contact-name-error" className="contact-error">{errors.name}</span></div>
            <div className="contact-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="Email" required maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} /><span id="contact-email-error" className="contact-error">{errors.email}</span></div>
          </div>
          <div className="contact-field"><label htmlFor="contact-subject">Subject (optional)</label><input id="contact-subject" name="subject" placeholder="Subject (Optional)" maxLength={160} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "contact-subject-error" : undefined}/><span id="contact-subject-error" className="contact-error">{errors.subject}</span></div>
          <div className="contact-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="Message" required minLength={10} maxLength={5000} rows={6} data-lenis-prevent aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined}/><span id="contact-message-error" className="contact-error">{errors.message}</span></div>
          <div className="contact-trap" aria-hidden="true"><label htmlFor="contact-website">Leave this empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
          <MagneticButton type="submit" variant="primary" className="contact-submit" disabled={status === "sending"}>
            <span>{status === "sending" ? "Sending" : status === "success" ? "Message Sent" : "Send Message"}</span><span aria-hidden="true" className={status === "sending" ? "contact-spinner" : "contact-arrow"}>{status === "sending" ? "" : status === "success" ? "✓" : "→"}</span>
          </MagneticButton>
          <p ref={statusRef} className="contact-status" role="status" aria-live="polite">{feedback}</p>
        </form>
      </div>
    </div>
    <footer ref={footer} className="contact-footer"><span>{PERSONAL_PROFILE.name}</span><button type="button" onClick={() => { scrollToChapter("zenith", 0); const target = document.querySelector<HTMLElement>("#zenith h1"); if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); } }}>Back to top <span aria-hidden="true">↑</span></button></footer>
  </ChapterSection>;
}
