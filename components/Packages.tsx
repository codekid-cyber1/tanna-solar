import { packs } from "@/lib/site";
export default function Packages({ onPick }: { onPick: (id: string) => void }) {
  return (
    <section className="night" id="systems">
      <div className="in">
        <h2>Three systems. All of them open up.</h2>
        <div className="packs">
          {packs.map((p) => (
            <article key={p.id}>
              <h3>{p.name}</h3>
              <p>{p.line}</p>
              <p className="price"><small>From</small> ₦{p.from.toLocaleString("en-NG")}</p>
              {/* bars share one scale, so the systems can be compared at a glance */}
              <dl>
                {([["Inverter", p.kva, 12, "kVA"], ["Battery", p.kwh, 20, "kWh"], ["Panels", p.panels, 16, ""]] as const).map(([k, v, max, u]) => (
                  <div key={k}><dt>{k}</dt><dd>{v} {u}</dd><i style={{ width: `${(v / max) * 100}%` }} /></div>
                ))}
              </dl>
              <ul>{p.runs.map((x) => <li key={x}>{x}</li>)}</ul>
              <button className="btn line" type="button" onClick={() => onPick(p.id)}>Get a quote for {p.name}</button>
            </article>
          ))}
        </div>
        <p className="note">Starting prices with installation. We confirm the final figure after a site visit.</p>
      </div>
    </section>
  );
}
