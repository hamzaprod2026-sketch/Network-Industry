import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { QuoteForm } from "@/components/site/QuoteForm";
import { companyInfo } from "@/data/catalogue";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { produit?: string; secteur?: string } => ({ ...(typeof search.produit === "string" ? { produit: search.produit } : {}), ...(typeof search.secteur === "string" ? { secteur: search.secteur } : {}) }),
  head: () => ({ meta: [
    { title: "Contact & demande de devis — Network Industry" },
    { name: "description", content: "Contactez Network Industry à Casablanca pour vos demandes de fournitures industrielles, d'outillage et de devis." },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  const { produit, secteur } = Route.useSearch();
  const initial = [produit, secteur ? `Secteur : ${secteur}` : undefined].filter(Boolean).join(" — ");
  return <>
    <section className="bg-anthracite text-anthracite-foreground"><div className="mx-auto max-w-7xl px-4 py-16 lg:py-20"><p className="text-eyebrow text-accent">Parlons de votre besoin</p><h1 className="mt-4 max-w-4xl text-4xl font-bold uppercase sm:text-5xl lg:text-6xl">Contact & demande de devis</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-steel">Décrivez-nous les produits, les quantités et les délais souhaités. Notre équipe pourra étudier votre demande et revenir vers vous.</p></div></section>
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:py-20"><div><p className="text-eyebrow text-primary">Nos coordonnées</p><h2 className="mt-3 text-3xl font-bold uppercase">Restons en contact</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">Notre équipe commerciale est disponible pour répondre à vos questions et vous orienter vers les bonnes références.</p><div className="mt-8 space-y-5">{[{icon:MapPin,title:"Adresse",value:companyInfo.address},{icon:Phone,title:"Téléphone",value:companyInfo.phoneDisplay},{icon:Mail,title:"E-mail",value:companyInfo.email},{icon:Clock3,title:"Horaires",value:companyInfo.hours}].map(c=><div key={c.title} className="flex gap-4 border-b border-border pb-5"><span className="grid h-11 w-11 shrink-0 place-items-center bg-secondary text-primary"><c.icon className="h-5 w-5"/></span><div><h3 className="font-display text-sm font-semibold uppercase">{c.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.value}</p></div></div>)}</div><a href={`https://wa.me/${companyInfo.whatsappNumber}`} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 border border-[#25D366] px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-[#25D366]/10"><MessageCircle className="h-5 w-5 text-[#25D366]"/> Nous écrire sur WhatsApp</a><div className="mt-8 overflow-hidden border border-border"><iframe title="Localisation Network Industry à Casablanca" src="https://www.google.com/maps?q=Zone%20industrielle%2C%20Casablanca%2C%20Maroc&output=embed" width="100%" height="260" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="border-0"/></div><p className="mt-2 text-xs text-muted-foreground">Localisation indicative : zone industrielle, Casablanca.</p></div><div><QuoteForm key={initial} defaultProducts={initial}/></div></section>
  </>;
}
