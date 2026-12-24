const qa = [
  ["What happens when NEPA brings light?", "The system takes it, tops up the battery and carries on. You don’t switch anything over."],
  ["Will it work in rainy season?", "Yes, with less sun to work with. We size the panels so ordinary cloudy days are covered, and the grid or a generator can top up the battery in a long wet spell."],
  ["Can I add more later?", "Yes. You can add panels or a second battery, up to what your inverter can handle. Tell us at the visit and we’ll leave room."],
  ["Can it carry my AC?", "An inverter AC, yes, from the Duplex up. Older ACs pull a lot more power when they start, so tell us which type you have."],
];
export default function Questions() {
  return (
    <section className="bone">
      <div className="in split">
        <h2>What people ask first</h2>
        <div>{qa.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  );
}
