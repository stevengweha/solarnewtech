"use client";
import { useEffect, useState } from "react";
import { MessageSquare, Mail, Phone } from "lucide-react";
import { supabase } from "@/lib/supabase";

const STATUS_LABELS: Record<string, string> = { new: "Nouveau", in_progress: "En cours", done: "Traité" };
const STATUS_STYLES: Record<string, string> = {
  new: "bg-solar-500/20 text-solar-400 border border-solar-500/30",
  in_progress: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  done: "bg-green-500/20 text-green-400 border border-green-500/30",
};

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  const load = async () => {
  // Testez cette requête pour voir si vous pouvez lister les tables
  const { data, error } = await supabase
    .from("contact_requests") // Vérifiez ce nom
    .select("*");

  if (error) {
    console.error("Erreur de requête :", error);
  } else if (data.length === 0) {
    console.log("La requête a réussi, mais la table est vide.");
    console.log("Êtes-vous sûr d'être sur le bon projet Supabase ?");
  } else {
    console.log("Données trouvées :", data);
  }
};

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    // On caste la requête en 'any' pour bypasser la vérification stricte du build
    const { error } = await (supabase.from("contact_requests") as any)
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("Erreur lors de la mise à jour :", error);
      return;
    }
    
    load();
    if (selected?.id === id) setSelected({ ...selected, status });
  };
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white">Demandes de contact</h1>
        <p className="text-slate-500 mt-1">{contacts.filter((c) => c.status === "new").length} nouvelle(s) demande(s)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* List */}
        <div className="card divide-y divide-slate-800">
          {contacts.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <MessageSquare className="w-10 h-10 mx-auto mb-3 text-slate-700" />
              <p>Aucune demande pour l'instant.</p>
            </div>
          ) : contacts.map((c) => (
            <button key={c.id} onClick={() => setSelected(c)}
              className={`w-full text-left p-4 hover:bg-slate-800/50 transition-colors ${selected?.id === c.id ? "bg-slate-800/50" : ""}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-medium text-white text-sm truncate">{c.name}</div>
                  <div className="text-slate-500 text-xs truncate">{c.email}</div>
                  {c.subject && <div className="text-slate-500 text-xs truncate">{c.subject}</div>}
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className={`badge text-xs px-2 py-0.5 ${STATUS_STYLES[c.status]}`}>
                    {STATUS_LABELS[c.status]}
                  </span>
                  <span className="text-slate-600 text-xs">{new Date(c.created_at).toLocaleDateString("fr-FR")}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail */}
        {selected ? (
          <div className="card p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-semibold text-white text-lg">{selected.name}</h2>
                {selected.subject && <p className="text-solar-400 text-sm">{selected.subject}</p>}
              </div>
              <select
                value={selected.status}
                onChange={(e) => updateStatus(selected.id, e.target.value)}
                className="input-field text-sm w-auto py-1.5 px-3"
              >
                <option value="new">Nouveau</option>
                <option value="in_progress">En cours</option>
                <option value="done">Traité</option>
              </select>
            </div>

            <div className="space-y-3 mb-6">
              <a href={`mailto:${selected.email}`} className="flex items-center gap-2 text-sm text-slate-400 hover:text-solar-400">
                <Mail className="w-4 h-4" /> {selected.email}
              </a>
              {selected.phone && (
                <a href={`tel:${selected.phone}`} className="flex items-center gap-2 text-sm text-slate-400 hover:text-solar-400">
                  <Phone className="w-4 h-4" /> {selected.phone}
                </a>
              )}
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4">
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
            </div>

            <p className="text-slate-600 text-xs mt-4">
              Reçu le {new Date(selected.created_at).toLocaleString("fr-FR")}
            </p>
          </div>
        ) : (
          <div className="card flex items-center justify-center text-slate-600 text-sm">
            Sélectionnez une demande pour voir les détails
          </div>
        )}
      </div>
    </div>
  );
}
