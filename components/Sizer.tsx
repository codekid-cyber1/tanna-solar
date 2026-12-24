"use client";
import { appliances, size, type Counts } from "@/lib/sizing";

type Props = { counts: Counts; setCounts: (c: Counts) => void; onPick: (id: string) => void };

export default function Sizer({ counts, setCounts, onPick }: Props) {
  const r = size(counts);
  const step = (id: string, d: number) => setCounts({ ...counts, [id]: Math.max(0, Math.min(40, (counts[id] ?? 0) + d)) });
  const none = r.kva === 0;
  return (
    <section className="gold" id="size">
      <div className="in split">
        <div>
          <h2>What do you want to keep on?</h2>
          <p className="lead">Add what you’d use when there’s no light. The answer changes as you go.</p>
          <ul className="apps">
            {appliances.map((a) => (
              <li key={a.id}>
                <span>{a.name}</span>
                <div className="step" role="group" aria-label={a.name}>
                  <button type="button" onClick={() => step(a.id, -1)} disabled={!counts[a.id]} aria-label={`Remove one: ${a.name}`}>−</button>
                  <output aria-live="polite">{counts[a.id]}</output>
                  <button type="button" onClick={() => step(a.id, 1)} aria-label={`Add one: ${a.name}`}>+</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="answer" aria-live="polite">
          <h3>{none ? "Add something to start" : r.pack ? `You’d be fine with ${r.pack.name}` : "You need a custom system"}</h3>
          <dl>
            <div><dt>Inverter</dt><dd>{r.kva}<small> kVA</small></dd></div>
            <div><dt>Battery</dt><dd>{r.kwh}<small> kWh</small></dd></div>
            <div><dt>Panels</dt><dd>{r.panels}<small> × 550 W</small></dd></div>
          </dl>
          <button className="btn dark" type="button" disabled={none} onClick={() => onPick(r.pack?.id ?? "custom")}>Ask for this quote</button>
          <p className="note">An estimate from typical wattages. A site survey gives the real figure.</p>
        </div>
      </div>
    </section>
  );
}
