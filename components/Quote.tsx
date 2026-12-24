"use client";
import { useRef, useState, type FormEvent } from "react";
import { packs, site } from "@/lib/site";
import { appliances, type Counts } from "@/lib/sizing";

const states = "Abia,Adamawa,Akwa Ibom,Anambra,Bauchi,Bayelsa,Benue,Borno,Cross River,Delta,Ebonyi,Edo,Ekiti,Enugu,FCT Abuja,Gombe,Imo,Jigawa,Kaduna,Kano,Katsina,Kebbi,Kogi,Kwara,Lagos,Nasarawa,Niger,Ogun,Ondo,Osun,Oyo,Plateau,Rivers,Sokoto,Taraba,Yobe,Zamfara".split(",");
const systems = [...packs.map((p) => ({ id: p.id, name: p.name })), { id: "custom", name: "Custom" }, { id: "unsure", name: "Not sure yet" }];

type Errors = Partial<Record<"name" | "phone" | "state", string>>;
type Props = { choice: string; setChoice: (id: string) => void; counts: Counts };

/** Nigerian mobile numbers: 0803… or +234 803… */
const cleanPhone = (v: string) => v.replace(/[\s()-]/g, "").replace(/^\+?234/, "0");
const okPhone = (v: string) => /^0[789][01]\d{8}$/.test(cleanPhone(v));

export default function Quote({ choice, setChoice, counts }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const bad: Errors = {};
    if (!get("name")) bad.name = "Tell us what to call you.";
    if (!okPhone(get("phone"))) bad.phone = "Enter an 11-digit mobile number, like 0803 123 4567.";
    if (!get("state")) bad.state = "Pick the state the building is in.";
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus(); return; }
    const uses = appliances.filter((a) => counts[a.id]).map((a) => `${a.name} × ${counts[a.id]}`).join(", ");
    setMessage([
      `Hello ${site.name}, I’d like a quote.`,
      `Name: ${get("name")}`, `Phone: ${get("phone")}`, `Building: ${get("building")}, ${get("state")}`,
      `System: ${systems.find((s) => s.id === choice)?.name}`, uses && `I want to run: ${uses}`, get("note") && `Note: ${get("note")}`,
    ].filter(Boolean).join("\n"));
    setCopied(false);
  }

  return (
    <section className="gold" id="quote">
      <div className="in split">
        <div>
          <h2>Ask for a quote</h2>
          <p className="lead">It takes a minute. Your appliance list from above comes along with it.</p>
        </div>
        {message ? (
          <div className="sent" role="status">
            <h3>{site.whatsapp ? "Your message is ready" : "This is the message we’d receive"}</h3>
            <pre>{message}</pre>
            <div className="row">
              {site.whatsapp && <a className="btn dark" target="_blank" rel="noreferrer" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}>Send on WhatsApp</a>}
              <button className="btn line-dark" type="button" onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => setCopied(false))}>{copied ? "Copied" : "Copy message"}</button>
              <button className="btn line-dark" type="button" onClick={() => setMessage("")}>Start again</button>
            </div>
            {!site.whatsapp && <p className="note">This is a concept site, so nothing has been sent.</p>}
          </div>
        ) : (
          <form ref={form} onSubmit={submit} noValidate>
            <Field label="Your name" id="name" error={errors.name}><input id="name" name="name" autoComplete="name" /></Field>
            <Field label="Phone number" id="phone" error={errors.phone}><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 123 4567" /></Field>
            <Field label="State" id="state" error={errors.state}>
              <select id="state" name="state" defaultValue=""><option value="" disabled>Choose a state</option>{states.map((s) => <option key={s}>{s}</option>)}</select>
            </Field>
            <Field label="Type of building" id="building">
              <select id="building" name="building">{["Flat", "Bungalow", "Duplex", "Shop", "Office", "Other"].map((s) => <option key={s}>{s}</option>)}</select>
            </Field>
            <fieldset><legend>System</legend>
              <div className="pills">{systems.map((s) => (
                <label key={s.id}><input type="radio" name="system" value={s.id} checked={choice === s.id} onChange={() => setChoice(s.id)} /><span>{s.name}</span></label>
              ))}</div>
            </fieldset>
            <Field label="Anything else? (optional)" id="note"><textarea id="note" name="note" rows={3} /></Field>
            <button className="btn dark" type="submit">Get my quote</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return <div className={`field ${error ? "bad" : ""}`}><label htmlFor={id}>{label}</label>{children}{error && <p role="alert">{error}</p>}</div>;
}
