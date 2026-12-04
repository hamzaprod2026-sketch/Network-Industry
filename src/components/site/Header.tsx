import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { companyInfo } from "@/data/catalogue";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/produits", label: "Produits" },
  { to: "/secteurs", label: "Secteurs" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="hidden bg-anthracite text-anthracite-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs">
          <p className="text-steel">
            Quincaillerie industrielle & outillage professionnel — {companyInfo.city} depuis{" "}
            {companyInfo.founded}
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${companyInfo.phoneHref}`} className="flex items-center gap-2 hover:text-accent">
              <Phone className="h-3.5 w-3.5" />
              {companyInfo.phoneDisplay}
            </a>
            <a href={`mailto:${companyInfo.email}`} className="hover:text-accent">
              {companyInfo.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:flex lg:justify-between">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 shrink-0 place-items-center bg-primary font-display text-lg font-bold text-primary-foreground">
              NI
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg font-semibold uppercase leading-none tracking-wide text-foreground">
                Network Industry
              </span>
              <span className="block truncate text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Quincaillerie industrielle
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="px-3 py-2 font-display text-sm font-medium uppercase tracking-wide text-muted-foreground transition-colors hover:text-primary"
                activeProps={{ className: "text-primary border-b-2 border-accent" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-3 inline-flex items-center bg-accent px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wide text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Demander un devis
            </Link>
          </nav>

          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
            className="shrink-0 border border-border p-2 text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className={cn("border-t border-border lg:hidden", open ? "block" : "hidden")}>
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 font-display text-sm uppercase tracking-wide text-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 inline-flex justify-center bg-accent px-5 py-3 font-display text-sm font-semibold uppercase tracking-wide text-accent-foreground"
            >
              Demander un devis
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
