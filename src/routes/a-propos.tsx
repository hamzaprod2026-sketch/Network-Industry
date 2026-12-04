import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, CheckCircle2, Handshake, Target, Wrench } from "lucide-react";
import aboutImg from "@/assets/about-workshop.jpg";
import { companyInfo } from "@/data/catalogue";

export const Route = createFileRoute("/a-propos")({
  head: () => ({ meta: [
    { title: "À propos — Network Industry | Expertise industrielle depuis 1983" },
    { name: "description", content: "Découvrez Network Industry, spécialiste de la quincaillerie industrielle et de l'outillage professionnel à Casablanca depuis 1983." },
  ] }),
  component: AboutPage,
});

const milestones = [
  { year: "1983", title: "Les débuts à Casablanca", text: "Network Industry construit ses premières relations avec les professionnels de l'industrie et du bâtiment." },
  { year: "Années 1990", title: "Élargissement du catalogue", text: "L'offre s'étend à la boulonnerie technique, à l'outillage spécialisé et aux équipements de maintenance." },
  { year: "Années 2000", title: "Un partenaire des entreprises", text: "Le service aux professionnels se structure autour du conseil, de la disponibilité des références et du suivi des besoins." },
  { year: "Aujourd'hui", title: "Une expertise qui continue", text: "Nous accompagnons les équipes achats, ateliers et chantiers avec cinq grandes familles de produits." },
];

function AboutPage() {
  return <>
    <section className="bg-anthracite text-anthracite-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <p className="text-eyebrow text-accent">Qui sommes-nous ? · Casablanca</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">L'expérience du terrain, au service des professionnels</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">Depuis {companyInfo.founded}, nous aidons les entreprises à trouver les fournitures industrielles et l'outillage adaptés à leurs exigences quotidiennes.</p>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
      <div className="relative"><img src={aboutImg} alt="Atelier et fournitures industrielles" className="h-[360px] w-full object-cover sm:h-[470px]" /><div className="absolute -bottom-5 right-0 bg-accent px-7 py-5 text-accent-foreground"><strong className="font-display text-4xl">+40</strong><span className="ml-2 text-xs font-semibold uppercase tracking-wider">ans d'expérience</span></div></div>
      <div><p className="text-eyebrow text-primary">Notre histoire</p><h2 className="mt-3 text-3xl font-bold uppercase sm:text-4xl">Un partenaire fiable, pas seulement un fournisseur</h2><p className="mt-6 leading-relaxed text-muted-foreground">Les impératifs d'un atelier, d'une ligne de production ou d'un chantier ne laissent pas de place à l'approximation. Notre métier consiste à comprendre votre besoin, identifier les bonnes références et vous proposer une solution cohérente avec vos contraintes techniques et opérationnelles.</p><p className="mt-4 leading-relaxed text-muted-foreground">Basés à {companyInfo.city}, nous mettons notre connaissance des produits de fixation, de l'outillage, du soudage et de la manutention au service des professionnels.</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{["Écoute des besoins métiers", "Conseil orienté application", "Sélection de produits fiables", "Suivi commercial professionnel"].map(x => <div key={x} className="flex items-start gap-3 text-sm font-medium"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{x}</div>)}</div></div>
    </section>
    <section className="bg-secondary py-16 lg:py-20"><div className="mx-auto max-w-7xl px-4"><p className="text-eyebrow text-primary">Notre parcours</p><h2 className="mt-3 text-3xl font-bold uppercase sm:text-4xl">Une histoire construite avec les professionnels</h2><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{milestones.map((m,i)=><article key={m.year} className="border-t-2 border-accent bg-card p-6 shadow-card"><span className="font-display text-2xl font-bold text-primary">{m.year}</span><h3 className="mt-4 font-display text-lg font-semibold uppercase">{m.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p></article>)}</div></div></section>
    <section className="mx-auto max-w-7xl px-4 py-16 lg:py-20"><p className="text-eyebrow text-primary">Nos engagements</p><h2 className="mt-3 text-3xl font-bold uppercase sm:text-4xl">Des principes concrets au quotidien</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{[{icon:Target,title:"Comprendre",text:"Qualifier précisément votre application, vos quantités et vos contraintes."},{icon:Award,title:"Sélectionner",text:"Vous orienter vers des références adaptées, avec les caractéristiques utiles à votre décision."},{icon:Handshake,title:"Accompagner",text:"Construire une relation durable grâce à la disponibilité, au conseil et au suivi."}].map(v=><div key={v.title} className="border-l-2 border-primary pl-6"><v.icon className="h-8 w-8 text-primary"/><h3 className="mt-4 font-display text-xl font-semibold uppercase">{v.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p></div>)}</div></section>
    <section className="bg-primary text-primary-foreground"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between"><div><h2 className="font-display text-2xl font-bold uppercase">Parlons de vos besoins industriels</h2><p className="mt-2 text-sm text-primary-foreground/80">Notre équipe est à votre écoute pour étudier votre demande.</p></div><Link to="/contact" className="inline-flex items-center gap-2 bg-accent px-6 py-4 font-display text-sm font-semibold uppercase text-accent-foreground">Nous contacter <ArrowRight className="h-4 w-4"/></Link></div></section>
  </>;
}
