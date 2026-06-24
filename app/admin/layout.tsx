import { redirect } from "next/navigation";
import Link from "next/link";
import { Sun, Package, Star, MessageSquare, LayoutDashboard, LogOut } from "lucide-react";
import { cookies } from "next/headers";


export default function AdminLayout({ children }: { children: React.ReactNode }) {

  const navItems = [
    { href: "/admin",               icon: LayoutDashboard, label: "Tableau de bord" },
    { href: "/admin/products",      icon: Package,         label: "Produits" },
    { href: "/admin/testimonials",  icon: Star,            label: "Témoignages" },
    { href: "/admin/contacts",      icon: MessageSquare,   label: "Demandes de contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-solar-500 rounded-lg flex items-center justify-center">
              <Sun className="w-5 h-5 text-slate-950" />
            </div>
            <span className="font-display text-lg font-bold text-white">
              Solar<span className="text-solar-400">NewTech</span>
            </span>
          </Link>
          <p className="text-xs text-slate-500 mt-1 ml-10">Administration</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400
                         hover:text-white hover:bg-slate-800 transition-colors"
            >
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <form action="/api/admin/logout" method="POST">
            <button type="submit"
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-400 transition-colors w-full px-3 py-2">
              <LogOut className="w-4 h-4" /> Déconnexion
            </button>
          </form>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <div className="flex-1 p-8">{children}</div>
      </div>
    </div>
  );
}
