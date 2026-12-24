import { site } from "@/lib/site";
export default function Nav() {
  return (
    <header className="nav">
      <a className="mark" href="#top">{site.name}</a>
      <nav aria-label="Main">
        <a className="wide" href="#size">Work out your size</a>
        <a className="wide" href="#systems">Systems</a>
        <a className="btn small" href="#quote">Get a quote</a>
      </nav>
    </header>
  );
}
