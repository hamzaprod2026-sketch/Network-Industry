import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { categories, companyInfo } from "@/data/catalogue";

export function Footer() {
  return (
    <footer className="bg-anthracite text-anthracite-foreground">
      <div className="h-1 diag-stripes" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center bg-primary font-display text-lg font-bold text-primary-foreground">
              NI
            </span>
            <span className="font-display text-lg font-semibold uppercase tracking-wide">
              Network Industry
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-steel">
            Distributeur marocain de quincaillerie industrielle et d'outillage professionnel depuis{" "}
            {companyInfo.founded}. Approvisionnement fiable pour l'industrie, le BTP et la
            maintenance.
          </p>
        </div>

        <div>
          <h3 className="text-eyebrow text-accent">Catalogue</h3>
          <ul className="mt-4 space-y-2 text-sm text-steel">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to="/produits"
                  search={{ categorie: c.id }}
                  className="transition-colors hover:text-anthracite-foreground"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-eyebrow text-accent">Société</h3>
          <ul className="mt-4 space-y-2 text-sm text-steel">
            <li>
              <Link to="/a-propos" className="transition-colors hover:text-anthracite-foreground">
                À propos
              </Link>
            </li>
            <li>
              <Link to="/secteurs" className="transition-colors hover:text-anthracite-foreground">
                Secteurs d'activité
              </Link>
            </li>
            <li>
              <Link to="/produits" className="transition-colors hover:text-anthracite-foreground">
                Produits
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-anthracite-foreground">
                Demander un devis
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-eyebrow text-accent">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-steel">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{companyInfo.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={`tel:${companyInfo.phoneHref}`} className="hover:text-anthracite-foreground">
                {companyInfo.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-anthracite-foreground">
                {companyInfo.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{companyInfo.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Network Industry — Tous droits réservés.
          </p>
          <p>Casablanca · Maroc · B2B uniquement</p>
        </div>
      </div>
    </footer>
  );
}
