"use client";

import { FormEvent, useState } from "react";
import "../contact/contact.css";
import "./meishi.css";
import content from "../../data/content.json";
import meishi from "../../data/meishi.json";

// 送信先はお問い合わせページと同じ（Google Apps Script）。種別 meishi で届く。
const FORM_ACTION = content.contactPage.formAction;
const { hero, problems, features, after, steps, notes, faq, form, closing } = meishi;

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function MeishiPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorDetail, setErrorDetail] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    if (!el.reportValidity()) return;

    if (!FORM_ACTION) {
      setStatus("error");
      setErrorDetail("送信先が設定されていません。");
      return;
    }

    const fd = new FormData(el);
    const purposes = fd.getAll("purpose").map(String);
    // どこから来たか（フォーム営業・広告・メールのURLに付けた utm_source / utm_campaign）を本文の末尾に添える
    const q = new URLSearchParams(window.location.search);
    const via = ["utm_source", "utm_medium", "utm_campaign"]
      .map((k) => (q.get(k) ? `${k}=${q.get(k)!.slice(0, 60)}` : ""))
      .filter(Boolean)
      .join(" ");
    const message = [
      `${form.countLabel}: ${fd.get("count") || ""}`,
      `${form.purposeLabel}: ${purposes.length ? purposes.join("、") : "（未選択）"}`,
      `${form.whenLabel}: ${fd.get("when") || ""}`,
      `${form.messageLabel}: ${fd.get("detail") || "（なし）"}`,
      `経路: ${via || "（なし）"}`,
    ].join("\n");

    const body = new FormData();
    body.set("name", String(fd.get("name") || ""));
    body.set("company", String(fd.get("company") || ""));
    body.set("email", String(fd.get("email") || ""));
    body.set("tel", String(fd.get("tel") || ""));
    body.set("type", form.type);
    body.set("typeLabel", form.typeLabel);
    body.set("message", message);
    if (fd.get("privacy")) body.set("privacy", "on");
    body.set("website", String(fd.get("website") || ""));

    setStatus("submitting");
    setErrorDetail("");
    try {
      const res = await fetch(FORM_ACTION, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      const data = await res
        .json()
        .catch(() => ({ ok: true } as { ok: boolean; error?: string }));
      if (data.ok === false) {
        setStatus("error");
        if (typeof data.error === "string") setErrorDetail(data.error);
        return;
      }
      setStatus("success");
      el.reset();
    } catch (err) {
      setStatus("error");
      setErrorDetail(err instanceof Error ? err.message : "");
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <main className="meishi-page">
      {/* 最初に見える所 */}
      <section className="meishi-hero">
        <div className="meishi-inner">
          <p className="meishi-hero__name">{hero.name}</p>
          <p className="meishi-hero__label">{hero.label}</p>
          <h1 className="meishi-hero__title">{hero.title}</h1>
          <p className="meishi-hero__lead">{hero.lead}</p>
          <a href="#form" className="meishi-btn">
            {hero.cta}
          </a>
          <p className="meishi-hero__note">{hero.note}</p>
        </div>
      </section>

      {/* こんなことはありませんか */}
      <section className="meishi-section meishi-section--alt">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{problems.title}</h2>
          <ul className="meishi-problems">
            {problems.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* できること */}
      <section className="meishi-section">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{features.title}</h2>
          <ol className="meishi-cards">
            {features.items.map((f, i) => (
              <li key={f.title} className="meishi-card">
                <span className="meishi-card__num">{i + 1}</span>
                <h3 className="meishi-card__title">{f.title}</h3>
                <p className="meishi-card__text">{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* データにしたあと（チラシ2枚目の「顧客の見える化／営業施策の分業化・集中化」） */}
      <section className="meishi-section meishi-section--brand">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{after.title}</h2>
          <p className="meishi-after__lead">{after.lead}</p>
          <ul className="meishi-after">
            {after.items.map((a) => (
              <li key={a.tag} className="meishi-after__item">
                <span className="meishi-after__tag">{a.tag}</span>
                <h3 className="meishi-card__title">{a.title}</h3>
                <p className="meishi-card__text">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ご利用の流れ */}
      <section className="meishi-section meishi-section--alt">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{steps.title}</h2>
          <ol className="meishi-steps">
            {steps.items.map((s, i) => (
              <li key={s.title} className="meishi-step">
                <span className="meishi-step__num">{i + 1}</span>
                <div>
                  <h3 className="meishi-step__title">{s.title}</h3>
                  <p className="meishi-step__text">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ご利用の前に */}
      <section className="meishi-section">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{notes.title}</h2>
          <dl className="meishi-notes">
            {notes.items.map((n) => (
              <div key={n.title} className="meishi-note">
                <dt>{n.title}</dt>
                <dd>{n.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* よくあるご質問 */}
      <section className="meishi-section meishi-section--alt">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{faq.title}</h2>
          <div className="meishi-faq">
            {faq.items.map((x) => (
              <details key={x.q} className="meishi-faq__item">
                <summary>{x.q}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ご相談の受付 */}
      <section className="meishi-section" id="form">
        <div className="meishi-inner">
          <h2 className="meishi-h2">{form.title}</h2>
          <p className="meishi-form-lead">{form.lead}</p>

          {status === "success" ? (
            <div className="contact-form contact-form__status contact-form__status--success v2-visible" role="status">
              <h3 className="contact-form__status-title">{form.successTitle}</h3>
              <p className="contact-form__status-text">{form.successText}</p>
            </div>
          ) : (
            <form className="contact-form v2-visible" onSubmit={handleSubmit} noValidate>
              {status === "error" && (
                <div className="contact-form__alert contact-form__alert--error" role="alert">
                  <strong>送信できませんでした</strong>
                  <p>{content.contactPage.errorMessage}</p>
                  {errorDetail && <p className="contact-form__alert-detail">{errorDetail}</p>}
                </div>
              )}

              <Field id="company" label="会社名" required>
                <input id="company" name="company" type="text" required autoComplete="organization" disabled={isSubmitting} className="contact-form__input" />
              </Field>
              <Field id="name" label="お名前" required>
                <input id="name" name="name" type="text" required autoComplete="name" disabled={isSubmitting} className="contact-form__input" />
              </Field>
              <Field id="email" label="メールアドレス" required>
                <input id="email" name="email" type="email" required autoComplete="email" disabled={isSubmitting} className="contact-form__input" />
              </Field>
              <Field id="tel" label="電話番号">
                <input id="tel" name="tel" type="tel" autoComplete="tel" disabled={isSubmitting} className="contact-form__input" />
              </Field>
              <Field id="count" label={form.countLabel} required>
                <select id="count" name="count" required defaultValue="" disabled={isSubmitting} className="contact-form__select">
                  <option value="" disabled>
                    選んでください
                  </option>
                  {form.countOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <fieldset className="contact-form__field meishi-fieldset" disabled={isSubmitting}>
                <legend className="contact-form__label">
                  {form.purposeLabel}
                  <span className="contact-form__badge contact-form__badge--optional">任意</span>
                </legend>
                <div className="meishi-checks">
                  {form.purposeOptions.map((o) => (
                    <label key={o} className="meishi-check">
                      <input type="checkbox" name="purpose" value={o} />
                      <span>{o}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <Field id="when" label={form.whenLabel} required>
                <select id="when" name="when" required defaultValue="" disabled={isSubmitting} className="contact-form__select">
                  <option value="" disabled>
                    選んでください
                  </option>
                  {form.whenOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="detail" label={form.messageLabel}>
                <textarea id="detail" name="detail" disabled={isSubmitting} className="contact-form__textarea" />
              </Field>

              <div className="contact-form__privacy">
                <label className="contact-form__privacy-label">
                  <input type="checkbox" name="privacy" required disabled={isSubmitting} className="contact-form__checkbox" />
                  <span>
                    <a href="/privacy" target="_blank" rel="noopener" className="contact-form__privacy-link">
                      プライバシーポリシー
                    </a>{" "}
                    に同意のうえ送信します。
                  </span>
                </label>
              </div>

              <div className="contact-form__honeypot" aria-hidden="true">
                <label htmlFor="website">この欄は空のままにしてください</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="contact-form__submit-wrap">
                <button type="submit" className="contact-form__submit" disabled={isSubmitting}>
                  {isSubmitting ? "送信しています…" : form.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* いちばん下 */}
      <section className="meishi-closing">
        <div className="meishi-inner">
          <p className="meishi-closing__title">{closing.title}</p>
          <a href="#form" className="meishi-btn meishi-btn--light">
            {closing.cta}
          </a>
        </div>
      </section>
    </main>
  );
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="contact-form__field">
      <label className="contact-form__label" htmlFor={id}>
        {label}
        <span
          className={`contact-form__badge ${required ? "contact-form__badge--required" : "contact-form__badge--optional"}`}
        >
          {required ? "必須" : "任意"}
        </span>
      </label>
      {children}
    </div>
  );
}
