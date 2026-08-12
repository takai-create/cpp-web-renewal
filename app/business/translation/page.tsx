"use client";

import { useEffect } from "react";
import "./translation.css";
import content from "../../../data/content.json";

const { translationPage: tp } = content;

export default function TranslationPage() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("v2-visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".v2-fade").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className="tr-page">
      {/* ===== Hero ===== */}
      <section className="tr-hero">
        <div className="tr-hero__inner">
          <p className="tr-hero__label">{tp.label}</p>
          <h1 className="tr-hero__title">{tp.title}</h1>
          <p className="tr-hero__sub">{tp.subtitle}</p>
          <p className="tr-hero__note">{tp.operatorNote}</p>
          <a
            href={tp.operatorSite.href}
            className="tr-hero__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {tp.operatorSite.label}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </section>

      {/* ===== Concept ===== */}
      <section className="tr-concept">
        <div className="tr-concept__inner v2-fade">
          <p className="tr-section__label">{tp.intro.label}</p>
          <h2 className="tr-concept__title">{tp.intro.title}</h2>
          {tp.intro.paragraphs.map((p, i) => (
            <p key={i} className="tr-concept__text">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* ===== Service styles ===== */}
      <section className="tr-services">
        <div className="tr-services__inner">
          <div className="tr-section__header v2-fade">
            <p className="tr-section__label">{tp.services.label}</p>
            <h2 className="tr-section__title">{tp.services.title}</h2>
            <p className="tr-section__lead">{tp.services.subtitle}</p>
          </div>
          <div className="tr-services__grid v2-fade">
            {tp.services.items.map((s, i) => (
              <div key={i} className="tr-service-card">
                <span className="tr-service-card__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="tr-service-card__name">{s.name}</h3>
                <p className="tr-service-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Strengths ===== */}
      <section className="tr-strengths">
        <div className="tr-strengths__inner">
          <div className="tr-section__header v2-fade">
            <p className="tr-section__label">{tp.strengths.label}</p>
            <h2 className="tr-section__title">{tp.strengths.title}</h2>
          </div>
          <div className="tr-strengths__grid v2-fade">
            {tp.strengths.items.map((s, i) => (
              <div key={i} className="tr-strength">
                <h3 className="tr-strength__title">{s.title}</h3>
                <p className="tr-strength__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Levels + Coverage ===== */}
      <section className="tr-coverage">
        <div className="tr-coverage__inner">
          <div className="tr-levels v2-fade">
            <p className="tr-section__label">{tp.levels.label}</p>
            <h2 className="tr-section__title">{tp.levels.title}</h2>
            <p className="tr-section__lead">{tp.levels.note}</p>
            <ul className="tr-chips">
              {tp.levels.items.map((l, i) => (
                <li key={i} className="tr-chip">
                  {l}
                </li>
              ))}
            </ul>
          </div>

          <div className="tr-coverage__grid v2-fade">
            <div className="tr-coverage__col">
              <h3 className="tr-coverage__title">{tp.coverage.languagesTitle}</h3>
              <ul className="tr-coverage__list">
                {tp.coverage.languages.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
            <div className="tr-coverage__col">
              <h3 className="tr-coverage__title">{tp.coverage.fieldsTitle}</h3>
              <ul className="tr-coverage__list">
                {tp.coverage.fields.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Clients ===== */}
      <section className="tr-clients">
        <div className="tr-clients__inner v2-fade">
          <p className="tr-section__label">{tp.clients.label}</p>
          <h2 className="tr-section__title">{tp.clients.title}</h2>
          <ul className="tr-clients__grid">
            {tp.clients.items.map((c, i) => (
              <li key={i} className="tr-client">
                {c}
              </li>
            ))}
          </ul>
          <p className="tr-clients__note">{tp.clients.note}</p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="tr-cta">
        <div className="tr-cta__inner v2-fade">
          <h2 className="tr-cta__title">{tp.cta.title}</h2>
          <div className="tr-cta__actions">
            <a href={tp.cta.primary.href} className="tr-cta__btn tr-cta__btn--primary">
              {tp.cta.primary.label}
            </a>
            <a
              href={tp.cta.secondary.href}
              className="tr-cta__btn tr-cta__btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              {tp.cta.secondary.label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
