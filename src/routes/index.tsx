import { createFileRoute } from "@tanstack/react-router";
import hero from "../assets/hero.jpg";
import frames from "../assets/frames.jpg";
import shop from "../assets/shop.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Optiek Olemans — Brillen met karakter" },
      { name: "description", content: "Familie-optiek met 50+ jaar traditie. Exclusief Oakley & Gucci, eigen werkplaats en topservice." },
      { property: "og:title", content: "Optiek Olemans — Brillen met karakter" },
      { property: "og:description", content: "Familie-optiek met 50+ jaar traditie. Exclusief Oakley & Gucci." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const brands = ["Oakley", "Gucci", "Ray-Ban", "Tom Ford", "Prada", "Persol", "Lindberg", "Oliver Peoples"];

const services = [
  { n: "01", t: "Oogmeting", d: "Een nauwkeurige meting met de nieuwste apparatuur, rustig en zonder haast." },
  { n: "02", t: "Eigen werkplaats", d: "Wij slijpen en monteren zelf, met de modernste machines en technieken." },
  { n: "03", t: "Snelle levering", d: "Grote voorraad glazen. Speciale glazen? Die hebben we snel binnen." },
  { n: "04", t: "Service na verkoop", d: "Bijstellen, herstellen, reinigen. Ook jaren later staan we voor je klaar." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
            olemans<span className="text-terra">●●</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#merken" className="hover:text-terra">Merken</a>
            <a href="#diensten" className="hover:text-terra">Diensten</a>
            <a href="#verhaal" className="hover:text-terra">Ons verhaal</a>
            <a href="#contact" className="hover:text-terra">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-terra">
            Maak een afspraak
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-20">
          <div>
            <span className="inline-block rounded-full bg-lime px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Familiezaak · 50+ jaar
            </span>
            <h1 className="mt-6 font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">
              Zie scherp.<br />
              <span className="italic text-terra">Kijk</span> beter.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Van vader op zoon, met een frisse blik. Topmerken, een eigen werkplaats en advies dat bij jóuw gezicht past.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-full bg-terra px-7 py-3 font-semibold text-accent-foreground hover:bg-primary">
                Boek je oogmeting
              </a>
              <a href="#merken" className="rounded-full border-2 border-primary px-7 py-3 font-semibold hover:bg-primary hover:text-primary-foreground">
                Ontdek de collectie
              </a>
            </div>
          </div>
          <div className="relative">
            <img src={hero} alt="Vrouw met opvallende schildpad-bril" fetchPriority="high" width={1672} height={940}
              className="aspect-[4/5] w-full rounded-[2rem] object-cover lg:aspect-[4/5]" />
            <div className="absolute -bottom-6 -left-4 rotate-[-6deg] rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-xl">
              <p className="text-xs uppercase tracking-widest opacity-70">Exclusieve verdeler</p>
              <p className="font-display text-2xl font-extrabold">Oakley × Gucci</p>
            </div>
          </div>
        </section>

        <section id="merken" className="overflow-hidden border-y-2 border-primary bg-lime py-5">
          <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-12 motion-reduce:animate-none">
            {[...brands, ...brands].map((b, i) => (
              <span key={i} className="font-display text-3xl font-extrabold uppercase text-primary">
                {b} <span className="text-terra">✦</span>
              </span>
            ))}
          </div>
        </section>

        <section id="diensten" className="mx-auto max-w-7xl px-5 py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="font-display text-5xl font-extrabold leading-none tracking-tight">Meer dan<br />een bril.</h2>
              <img src={frames} alt="Designer monturen op pastel sokkels" loading="lazy" width={1254} height={1254}
                className="mt-8 aspect-square w-full rounded-[2rem] object-cover" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.n} className="group rounded-[1.5rem] border-2 border-primary bg-card p-7 transition hover:-translate-y-1 hover:bg-terra hover:text-accent-foreground">
                  <span className="font-display text-sm font-bold text-terra group-hover:text-accent-foreground">{s.n}</span>
                  <h3 className="mt-10 font-display text-2xl font-extrabold">{s.t}</h3>
                  <p className="mt-3 text-sm opacity-80">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="verhaal" className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:items-center">
            <img src={shop} alt="Interieur van de winkel" loading="lazy" width={1448} height={1086}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
            <div>
              <p className="text-sm uppercase tracking-widest text-lime">Ons verhaal</p>
              <h2 className="mt-4 font-display text-5xl font-extrabold leading-none">Traditie, maar dan<br />met lef.</h2>
              <p className="mt-6 text-lg opacity-80">
                Optiek Olemans is al meer dan 50 jaar een familiezaak. Wat begon bij vader, zet zoon voort — met dezelfde vakkennis en een eigen werkplaats vol moderne machines.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-8">
                {[["50+", "jaar ervaring"], ["2", "generaties"], ["1000+", "monturen"]].map(([a, b]) => (
                  <div key={b}>
                    <p className="font-display text-4xl font-extrabold text-lime">{a}</p>
                    <p className="text-sm opacity-70">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-24">
          <div className="rounded-[2.5rem] bg-terra px-8 py-16 text-center text-accent-foreground sm:px-16">
            <h2 className="font-display text-5xl font-extrabold leading-none sm:text-7xl">Kom eens langs.</h2>
            <p className="mx-auto mt-6 max-w-lg text-lg opacity-90">
              Probeer gerust honderden monturen. Voor een oogmeting maak je best even een afspraak.
            </p>
            <a href="tel:+3200000000" className="mt-10 inline-block rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground hover:bg-lime hover:text-primary">
              Bel voor een afspraak
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <span className="font-display font-extrabold text-foreground">olemans<span className="text-terra">●●</span></span>
          <span>© {new Date().getFullYear()} Optiek Olemans · Familiezaak sinds 50+ jaar</span>
        </div>
      </footer>
    </div>
  );
}
