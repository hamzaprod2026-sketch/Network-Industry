import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Building2,
  Headset,
  ShieldCheck,
  Truck,
} from "lucide-react";
import heroImg from "@/assets/hero-warehouse.jpg";
import { categories } from "@/data/catalogue";
import { QuoteForm } from "@/components/site/QuoteForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Network Industry — Quincaillerie industrielle & outillage, Casablanca" },
      {
        name: "description",
        content:
          "Depuis 1983 à Casablanca : boulonnerie, outillage professionnel, électroportatif, soudage et roulettes pour l'industrie, le BTP et la maintenance. Devis rapide.",
      },
      {
        property: "og:title",
        content: "Network Industry — Quincaillerie industrielle & outillage",
      },
      {
        property: "og:description",
        content:
          "Plus de 40 ans d'expertise en fournitures industrielles au Maroc. Demandez votre devis sous 24h.",
      },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "+40", label: "ans d'expérience" },
  { value: "5", label: "familles de produits" },
  { value: "10 000+", label: "références disponibles" },
  { value: "24h", label: "réponse aux devis" },
];

const advantages = [
  {
    icon: Boxes,
    title: "Stock permanent",
    text: "Des milliers de références en stock à Casablanca pour éviter tout arrêt de production.",
  },
  {
    icon: BadgeCheck,
    title: "Qualité certifiée",
    text: "Marques reconnues, normes DIN/ISO respectées et certificats matière sur demande.",
  },
  {
    icon: Headset,
    title: "Conseil technique",
    text: "Une équipe qui connaît vos contraintes et recommande la bonne référence, pas la plus chère.",
  },
  {
    icon: Truck,
    title: "Livraison rapide",
    text: "Livraison sur tout le Royaume, enlèvement possible le jour même à notre dépôt.",
  },
  {
    icon: ShieldCheck,
    title: "Fiabilité B2B",
    text: "Tarifs négociés, comptes clients, reporting et suivi de commandes structuré.",
  },
  {
    icon: Building2,
    title: "Grands comptes",
    text: "Industriels, entreprises de BTP et services de maintenance nous font confiance depuis des décennies.",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate bg-anthracite text-anthracite-foreground">
        <img
          src={heroImg}
          alt="Entrepôt de quincaillerie industrielle et outillage professionnel à Casablanca"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-anthracite via-anthracite/85 to-anthracite/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:py-32">
          <p className="text-eyebrow text-accent">Casablanca · Depuis 1983</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            La quincaillerie industrielle qui tient vos délais
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">
            Boulonnerie, outillage professionnel, électroportatif, soudage et manutention :
            Network Industry approvisionne l'industrie, le BTP et la maintenance marocaine avec
            des produits fiables et un conseil technique concret.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent px-7 py-4 font-display text-sm font-semibold uppercase tracking-wide text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/produits"
              className="inline-flex items-center gap-2 border border-white/25 px-7 py-4 font-display text-sm font-semibold uppercase tracking-wide text-anthracite-foreground transition-colors hover:bg-white/10"
            >
              Voir le catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-4 text-center lg:text-left">
              <p className="font-display text-4xl font-bold text-primary lg:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm uppercase tracking-wide text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Expertises */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <p className="text-eyebrow text-primary">Nos expertises</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold uppercase sm:text-4xl">
          Cinq familles de produits, un seul fournisseur
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/produits"
              search={{ categorie: c.id }}
              className="group flex flex-col overflow-hidden border border-border bg-card shadow-card transition-shadow hover:shadow-industrial"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-0 top-0 bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground">
                  {c.short}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold uppercase">{c.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-primary">
                  Découvrir <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="bg-anthracite py-20 text-anthracite-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-eyebrow text-accent">Pourquoi nous choisir</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold uppercase sm:text-4xl">
            Quatre décennies au service des professionnels
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <div key={a.title} className="border-l-2 border-accent pl-5">
                <a.icon className="h-7 w-7 text-accent" />
                <h3 className="mt-4 font-display text-lg font-semibold uppercase">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Devis rapide */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-eyebrow text-primary">Devis rapide</p>
            <h2 className="mt-3 text-3xl font-bold uppercase sm:text-4xl">
              Envoyez votre besoin, nous chiffrons sous 24h
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Décrivez les références, quantités et délais souhaités. Un technico-commercial vous
              rappelle avec une proposition claire, les équivalences disponibles et les
              alternatives en stock.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Réponse chiffrée sous 24h ouvrées",
                "Équivalences techniques proposées",
                "Tarifs dégressifs selon volumes",
                "Suivi de commande dédié",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm compact />
        </div>
      </section>
    </>
  );
}
