import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface QuoteFormProps {
  compact?: boolean;
  defaultProducts?: string;
}

export function QuoteForm({ compact = false, defaultProducts = "" }: QuoteFormProps) {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({
    nom: "",
    societe: "",
    telephone: "",
    email: "",
    produits: defaultProducts,
    message: "",
  });

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success("Demande de devis enregistrée", {
      description: "Notre équipe vous répond sous 24h ouvrées.",
    });
  };

  if (sent) {
    return (
      <div
        className={cn(
          "flex flex-col justify-center border border-border bg-secondary p-8 text-center shadow-card",
          compact ? "" : "h-full",
        )}
      >
        <h3 className="font-display text-2xl font-semibold uppercase text-primary">Merci !</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Votre demande de devis a bien été prise en compte. Un technico-commercial Network
          Industry vous contacte sous 24h ouvrées.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mx-auto mt-6 border border-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-border bg-card p-6 shadow-card sm:p-8"
      id="devis"
    >
      <h3 className="font-display text-xl font-semibold uppercase">Demande de devis</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Tous les champs marqués d'un * sont obligatoires.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="nom">Nom et prénom *</Label>
          <Input id="nom" required value={values.nom} onChange={set("nom")} placeholder="Karim Alami" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="societe">Société *</Label>
          <Input
            id="societe"
            required
            value={values.societe}
            onChange={set("societe")}
            placeholder="Nom de votre entreprise"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="telephone">Téléphone *</Label>
          <Input
            id="telephone"
            type="tel"
            required
            value={values.telephone}
            onChange={set("telephone")}
            placeholder="+212 6 00 00 00 00"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            type="email"
            required
            value={values.email}
            onChange={set("email")}
            placeholder="achats@societe.ma"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="produits">Produits recherchés *</Label>
          <Input
            id="produits"
            required
            value={values.produits}
            onChange={set("produits")}
            placeholder="Ex : boulonnerie 8.8 M12, disques à tronçonner 230 mm"
          />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            rows={compact ? 3 : 5}
            value={values.message}
            onChange={set("message")}
            placeholder="Quantités, délais souhaités, contraintes techniques…"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-accent px-6 py-4 font-display text-sm font-semibold uppercase tracking-wide text-accent-foreground transition-colors hover:bg-accent/90"
      >
        Envoyer ma demande
      </button>
    </form>
  );
}
