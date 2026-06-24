"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error: err } = await (supabase.from("contact_requests")as any).insert([form]);
    if (err) {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } else {
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    }
    setLoading(false);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2">
            <h1 className="section-title mb-4">Contactez-nous</h1>
            <p className="text-slate-400 mb-10 leading-relaxed">
              Une question, un projet, une demande de devis ? Notre équipe vous répond sous 24 heures ouvrées.
            </p>

            <div className="space-y-6">
              {[
                { icon: Mail, label: "Email", value: "contact@solartech.fr", href: "mailto:contact@solartech.fr" },
                { icon: Phone, label: "Téléphone", value: "+237 698 784 865", href: "tel:+237698784865" },
                { icon: MapPin, label: "Adresse", value: "centre ville\nyaounde Cameroun", href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-solar-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-solar-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-slate-300 hover:text-solar-400 transition-colors whitespace-pre-line">
                        {value}
                      </a>
                    ) : (
                      <span className="text-slate-300 whitespace-pre-line">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 card p-6">
              <h3 className="font-semibold text-white mb-3">Horaires d'ouverture</h3>
              <div className="space-y-1 text-sm text-slate-400">
                <div className="flex justify-between"><span>Lundi – Vendredi</span><span className="text-slate-300">9h – 18h</span></div>
                <div className="flex justify-between"><span>Samedi</span><span className="text-slate-300">10h – 14h</span></div>
                <div className="flex justify-between"><span>Dimanche</span><span className="text-slate-500">Fermé</span></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card p-8">
              {success ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-solar-400 mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold text-white mb-3">Message envoyé !</h2>
                  <p className="text-slate-400 mb-6">Nous vous répondrons sous 24 heures ouvrées.</p>
                  <button onClick={() => setSuccess(false)} className="btn-outline">
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-xl font-bold text-white mb-2">Votre demande</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-slate-400 mb-1.5">Nom complet *</label>
                      <input
                        required
                        className="input-field"
                        placeholder="Jean Dupont"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-1.5">Email *</label>
                      <input
                        required
                        type="email"
                        className="input-field"
                        placeholder="jean@exemple.fr"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-slate-400 mb-1.5">Téléphone</label>
                      <input
                        type="tel"
                        className="input-field"
                        placeholder="+33 6 00 00 00 00"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-slate-400 mb-1.5">Sujet</label>
                      <select
                        className="input-field"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      >
                        <option value="">Sélectionner...</option>
                        <option>Demande de devis</option>
                        <option>Question produit</option>
                        <option>SAV / Garantie</option>
                        <option>Autre</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-1.5">Message *</label>
                    <textarea
                      required
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Décrivez votre projet, vos besoins ou votre question..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {error && <p className="text-red-400 text-sm">{error}</p>}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Envoi en cours..." : (<><Send className="w-5 h-5" /> Envoyer le message</>)}
                  </button>

                  <p className="text-slate-600 text-xs text-center">
                    En soumettant ce formulaire, vous acceptez que vos données soient traitées pour répondre à votre demande.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
