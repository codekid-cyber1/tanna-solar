"use client";
import { useState } from "react";
import Smooth from "./Smooth";
import Nav from "./Nav";
import Film from "./Film";
import Sizer from "./Sizer";
import Packages from "./Packages";
import Steps from "./Steps";
import Questions from "./Questions";
import Quote from "./Quote";
import { site } from "@/lib/site";
import { startCounts, type Counts } from "@/lib/sizing";

export default function Site() {
  const [counts, setCounts] = useState<Counts>(startCounts);
  const [choice, setChoice] = useState("unsure");
  const pick = (id: string) => {
    setChoice(id);
    document.getElementById("quote")?.scrollIntoView();
  };
  return (
    <>
      <a className="skip" href="#size">Skip the film</a>
      <Smooth />
      <Nav />
      <main>
        <Film />
        <Sizer counts={counts} setCounts={setCounts} onPick={pick} />
        <Packages onPick={pick} />
        <Steps />
        <Questions />
        <Quote choice={choice} setChoice={setChoice} counts={counts} />
      </main>
      <footer><span className="mark">{site.name}</span><span>{site.credit}</span></footer>
    </>
  );
}
