import { createFileRoute } from "@tanstack/react-router";
import { Facebook } from "lucide-react";
import { collectionBrands } from "../lib/brands";
import { openingHours } from "../lib/hours";
import hero from "../assets/hero.jpg";
import frames from "../assets/frames.jpg";
import banner from "../assets/banner.jpg.asset.json";
import logoMark from "../assets/logo-k-symbol.png.asset.json";
import logoLockup from "../assets/logo-k-full.png.asset.json";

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

const brands = [
  { name: "Oakley", style: "Sportief & uitgesproken", description: "Een energieke look, met karakter. Voor wie graag zijn eigen richting kiest." },
  { name: "Gucci", style: "Mode & persoonlijkheid", description: "Opvallende vormen en verfijnde details. Een montuur dat je stijl onderstreept." },
];

const facebookUrl = "https://www.facebook.com/p/Optiek-Olemans-100057101453593/";

const services = [
  { t: "Oogmeting", d: "Een nauwkeurige meting met de nieuwste apparatuur, rustig en zonder haast." },
  { t: "Eigen werkplaats", d: "Wij slijpen en monteren zelf, met de modernste machines en technieken." },
  { t: "Snelle levering", d: "Grote voorraad glazen. Speciale glazen? Die hebben we snel binnen." },
  { t: "Service na verkoop", d: "Bijstellen, herstellen, reinigen. Ook jaren later staan we voor je klaar." },
];

const navLinks = [
  { href: "#merken", label: "Merken" },
  { href: "#diensten", label: "Diensten" },
  { href: "#verhaal", label: "Ons verhaal" },
  { href: "#contact", label: "Contact" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans font-light text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoMark.url} alt="" aria-hidden className="h-8 w-auto" />
            <span className="font-display text-lg leading-none tracking-tight">
              Optiek Olemans
              <span className="mt-1 block text-[10px] uppercase tracking-[0.28em] text-coral-deep">
                Filip
              </span>
            </span>
          </a>
          <nav className="hidden gap-9 text-xs uppercase tracking-[0.18em] md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-muted-foreground transition-colors hover:text-coral-deep">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-primary px-6 py-3 text-xs uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-coral-deep hover:text-coral-foreground"
          >
            Maak een afspraak
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-24">
          <div>
            <p className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-coral-deep">
              <span className="h-px w-10 bg-coral" />
              Familiezaak · 50+ jaar
            </p>
            <h1 className="mt-8 font-display text-6xl font-light leading-[1.02] tracking-tight sm:text-8xl">
              Zie scherp.
              <br />
              <span className="italic text-coral">Kijk</span> beter.
            </h1>
            <p className="mt-8 max-w-md text-lg text-muted-foreground">
              Van vader op zoon, met een oog voor detail. Topmerken, een eigen werkplaats en advies dat bij jóuw gezicht past.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-primary px-8 py-4 text-xs uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-coral-deep hover:text-coral-foreground"
              >
                Boek je oogmeting
              </a>
              <a
                href="#merken"
                className="rounded-full border border-coral/40 px-8 py-4 text-xs uppercase tracking-[0.18em] transition-colors hover:border-coral-deep hover:text-coral-deep"
              >
                Ontdek de collectie
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-xl border border-coral/30" aria-hidden="true" />
            <img
              src={hero}
              alt="Vrouw met opvallende schildpad-bril"
              fetchPriority="high"
              width={1672}
              height={940}
              className="relative aspect-[4/5] w-full rounded-lg object-cover shadow-soft"
            />
            <div className="absolute -bottom-8 -left-6 rounded-lg border border-coral/30 bg-card px-6 py-5 shadow-lift">
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Exclusieve verdeler</p>
              <p className="mt-1 font-display text-xl font-medium">Oakley × Gucci</p>
            </div>
          </div>
        </section>

        <section id="merken" className="scroll-mt-28 border-y border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
            <div className="grid gap-7 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div>
                <p className="flex items-center gap-4 text-xs uppercase tracking-normal text-coral-deep">
                  <span className="h-px w-10 bg-coral" />
                  Onze merken
                </p>
                <h2 className="mt-6 max-w-lg font-display text-4xl font-light leading-tight tracking-normal sm:text-5xl">
                  Een montuur dat<br />
                  <span className="italic text-coral-deep">bij je past.</span>
                </h2>
              </div>
              <p className="max-w-md text-lg text-muted-foreground lg:pb-2">
                Van sportief tot verfijnd: ontdek verschillende stijlen en vind jouw favoriet. We helpen je graag kiezen, op jouw tempo.
              </p>
            </div>
            <ul className="mt-14 grid gap-10 border-t border-border pt-10 sm:grid-cols-2 sm:gap-16">
              {brands.map((brand) => (
                <li key={brand.name}>
                  <p className="text-xs uppercase tracking-normal text-coral-deep">{brand.style}</p>
                  <h3 className="mt-3 font-display text-4xl font-light tracking-normal sm:text-5xl">{brand.name}</h3>
                  <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">{brand.description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 border-t border-border pt-8">
              <p className="text-xs uppercase tracking-normal text-coral-deep">Ook in onze collectie</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
                {collectionBrands.filter((name) => !brands.some((brand) => brand.name === name)).map((name) => (
                  <li key={name} className="min-w-0 break-words text-base text-muted-foreground">{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="diensten" className="mx-auto max-w-7xl px-5 py-28">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <p className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-coral-deep">
                <span className="h-px w-10 bg-coral" />
                Wat we doen
              </p>
              <h2 className="mt-6 font-display text-5xl font-light leading-[1.05] tracking-tight">
                Meer dan
                <br />
                een bril.
              </h2>
              <div className="relative mt-10">
                <div className="absolute -inset-3 rounded-xl border border-coral/25" aria-hidden="true" />
                <img
                  src={frames}
                  alt="Designer monturen op pastel sokkels"
                  loading="lazy"
                  width={1254}
                  height={1254}
                  className="relative aspect-square w-full rounded-lg object-cover shadow-soft"
                />
              </div>
            </div>

            <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.t} className="border-t border-coral/30 pt-6">
                  <h3 className="font-display text-2xl font-light">{s.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="verhaal" className="bg-petrol text-petrol-foreground">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl border border-coral/30" aria-hidden="true" />
              <img
                src={banner.url}
                alt="Het team van Optiek Olemans"
                loading="lazy"
                width={1500}
                height={803}
                className="relative aspect-[1500/803] w-full rounded-lg object-cover"
              />
            </div>
            <div>
              <p className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-coral">
                <span className="h-px w-10 bg-coral" />
                Ons verhaal
              </p>
              <h2 className="mt-6 font-display text-5xl font-light leading-[1.05] tracking-tight">
                Traditie, met
                <br />
                <span className="italic text-coral">klasse</span>.
              </h2>
              <p className="mt-7 max-w-md text-lg text-petrol-foreground/85">
                Optiek Olemans is al meer dan 50 jaar een familiezaak. Wat begon bij vader, zet zoon voort — met dezelfde
                vakkennis en een eigen werkplaats vol moderne machines.
              </p>
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-coral/25 pt-8">
                {[["50+", "jaar ervaring"], ["2", "generaties"], ["1000+", "monturen"]].map(([a, b]) => (
                  <div key={b}>
                    <p className="font-display text-4xl font-light text-coral">{a}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-petrol-foreground/75">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-28">
          <div className="relative rounded-xl border border-coral/30 bg-card px-8 py-20 text-center shadow-soft sm:px-16">
            <p className="flex items-center justify-center gap-4 text-xs uppercase tracking-[0.22em] text-coral-deep">
              <span className="h-px w-10 bg-coral" />
              Bezoek ons
              <span className="h-px w-10 bg-coral" />
            </p>
            <h2 className="mt-8 font-display text-5xl font-light leading-[1.05] tracking-tight sm:text-7xl">
              Kom eens langs.
            </h2>
            <p className="mx-auto mt-7 max-w-lg text-lg text-muted-foreground">
              Probeer gerust honderden monturen. Voor een oogmeting maak je best even een afspraak.
            </p>
            <div className="mt-12 flex flex-col items-center gap-8 text-sm sm:flex-row sm:justify-center sm:gap-14">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-coral-deep">Adres</p>
                <p className="mt-2 font-display text-xl font-light text-foreground">Markt 17</p>
                <p className="font-display text-xl font-light text-foreground">9160 Lokeren</p>
              </div>
              <span className="hidden h-14 w-px bg-coral/30 sm:block" />
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-coral-deep">Telefoon</p>
                <a
                  href="tel:+3293483643"
                  className="mt-2 block font-display text-xl font-light text-foreground transition-colors hover:text-coral-deep"
                >
                  09 348 36 43
                </a>
              </div>
              <span className="hidden h-14 w-px bg-coral/30 sm:block" />
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-coral-deep">E-mail</p>
                <a
                  href="mailto:filipolemans@skynet.be"
                  className="mt-2 block font-display text-xl font-light text-foreground transition-colors hover:text-coral-deep"
                >
                  filipolemans@skynet.be
                </a>
              </div>
            </div>
            <div className="mt-10 border-t border-coral/25 pt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-coral-deep">Openingsuren</p>
              <ul className="mt-4 flex flex-wrap items-baseline justify-center gap-x-10 gap-y-3 text-sm">
                {openingHours.map((h) => (
                  <li key={h.day} className="text-muted-foreground">
                    <span className="font-display text-base text-foreground">{h.day}</span>
                    <span className="ml-2">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="tel:+3293483643"
              className="mt-12 inline-block rounded-full bg-primary px-10 py-4 text-xs uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-coral-deep hover:text-coral-foreground"
            >
              Bel voor een afspraak
            </a>
            <div className="mt-9">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-coral-deep"
              >
                <Facebook className="h-4 w-4" />
                Volg ons op Facebook
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-9 text-xs uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <img
            src={logoLockup.url}
            alt="Optiek Olemans Filip"
            className="h-36 w-auto self-start sm:self-auto"
          />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <span>© {new Date().getFullYear()} Optiek Olemans · Familiezaak sinds 50+ jaar</span>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-coral-deep"
            >
              <Facebook className="h-4 w-4" />
              Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
