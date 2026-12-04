"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import site, { phoneIsPlaceholder } from "@/data/site";
import services from "@/data/services";

const empty = {
  name: "",
  business: "",
  email: "",
  phone: "",
  service: "",
  brief: "",
};

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Add your name.";
  if (values.business.trim().length < 2) errors.business = "Add the business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Add a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 8) errors.phone = "Add a phone or WhatsApp number.";
  if (!values.service) errors.service = "Choose a service, or “Not sure yet”.";
  if (values.brief.trim().length < 12) errors.brief = "Tell us a little about the project.";
  return errors;
}

function briefText(values) {
  return [
    "New enquiry from the NINE30 Media website",
    `Name: ${values.name.trim()}`,
    `Business: ${values.business.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Service: ${values.service}`,
    "",
    values.brief.trim(),
  ].join("\n");
}

export default function ContactForm() {
  const params = useSearchParams();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [honeypot, setHoneypot] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState("");

  useEffect(() => {
    const preset = params.get("service");
    if (!preset) return;
    const fromCategory = {
      Video: "Video Production",
      Design: "Graphic Design",
      Branding: "Branding",
      Photography: "Photography & Product Shoots",
      Web: "Website Development",
      Campaigns: "Social Media Marketing",
    };
    const service = fromCategory[preset] || preset;
    const known = services.some((item) => item.title === service) || service === "Not sure yet";
    if (known) setValues((current) => ({ ...current, service }));
  }, [params]);

  const delivery = useMemo(() => {
    if (site.formEndpoint) return "We receive this enquiry directly.";
    if (!phoneIsPlaceholder()) return "Sending opens WhatsApp with your brief, ready for you to deliver.";
    return "Sending opens an email with your brief.";
  }, []);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setFailed("");
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (honeypot) {
      setSent(true);
      return;
    }

    const text = briefText(values);

    if (site.formEndpoint) {
      setSending(true);
      try {
        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...values, brief: values.brief.trim() }),
        });
        if (!response.ok) throw new Error("Request failed");
        setSent(true);
      } catch {
        setFailed("The form could not be sent. Email the studio and we will take it from there.");
      } finally {
        setSending(false);
      }
      return;
    }

    if (!phoneIsPlaceholder()) {
      window.open(
        `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "Project enquiry — NINE30 Media"
      )}&body=${encodeURIComponent(text)}`;
    }
    setSent(true);
  }

  if (sent) {
    const text = briefText(values);
    const href = !phoneIsPlaceholder()
      ? `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(text)}`
      : `mailto:${site.email}?subject=${encodeURIComponent(
          "Project enquiry — NINE30 Media"
        )}&body=${encodeURIComponent(text)}`;

    return (
      <div className="form-success" role="status">
        <p className="kicker">Enquiry ready</p>
        <h2>Your brief is prepared.</h2>
        <p>
          If a chat or email window did not open, use the button below. You can also write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <a className="btn" href={href} target={!phoneIsPlaceholder() ? "_blank" : undefined} rel="noreferrer">
          Open the message
        </a>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="company_website">Website</label>
        <input
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={update}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name ? <small className="err">{errors.name}</small> : null}
      </div>
      <div className="field">
        <label htmlFor="business">Business</label>
        <input
          id="business"
          name="business"
          autoComplete="organization"
          value={values.business}
          onChange={update}
          aria-invalid={Boolean(errors.business)}
        />
        {errors.business ? <small className="err">{errors.business}</small> : null}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? <small className="err">{errors.email}</small> : null}
      </div>
      <div className="field">
        <label htmlFor="phone">Phone / WhatsApp</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={update}
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone ? <small className="err">{errors.phone}</small> : null}
      </div>
      <div className="field">
        <label htmlFor="service">Service interest</label>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={update}
          aria-invalid={Boolean(errors.service)}
        >
          <option value="">Select a service</option>
          {services.map((item) => (
            <option key={item.slug} value={item.title}>
              {item.title}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        {errors.service ? <small className="err">{errors.service}</small> : null}
      </div>
      <div className="field">
        <label htmlFor="brief">Project brief</label>
        <textarea
          id="brief"
          name="brief"
          value={values.brief}
          onChange={update}
          aria-invalid={Boolean(errors.brief)}
        />
        {errors.brief ? <small className="err">{errors.brief}</small> : null}
      </div>
      {failed ? <p className="err">{failed}</p> : null}
      <div>
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send the brief"} <span aria-hidden="true">→</span>
        </button>
        <p className="form-note" style={{ marginTop: "0.8rem" }}>
          {delivery}
        </p>
      </div>
    </form>
  );
}
