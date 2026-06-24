# ☀️ SolarTech — Site Vitrine Next.js + Supabase

Site vitrine professionnel pour la vente d'équipements solaires avec espace d'administration.

## Stack technique

- **Next.js 14** (App Router, Server Components)
- **Supabase** (PostgreSQL, Row-Level Security, Auth)
- **Tailwind CSS** (design sombre, palette solaire ambrée)
- **TypeScript** (types complets générés depuis le schéma)

---

## Structure du projet

```
solar-vitrine/
├── app/
│   ├── page.tsx                  # Page d'accueil
│   ├── produits/
│   │   ├── page.tsx              # Catalogue avec filtres par catégorie
│   │   └── [slug]/page.tsx       # Fiche produit
│   ├── a-propos/page.tsx         # Page À propos
│   ├── faq/page.tsx              # FAQ accordéon
│   ├── contact/page.tsx          # Formulaire de contact / devis
│   ├── admin/
│   │   ├── layout.tsx            # Layout admin avec sidebar
│   │   ├── page.tsx              # Tableau de bord (stats + demandes récentes)
│   │   ├── login/page.tsx        # Page de connexion admin
│   │   ├── products/page.tsx     # CRUD produits
│   │   ├── testimonials/page.tsx # Gestion témoignages (publication/masquage)
│   │   └── contacts/page.tsx     # Suivi des demandes de contact
│   └── api/admin/
│       ├── login/route.ts        # API authentification (cookie httpOnly)
│       └── logout/route.ts       # API déconnexion
├── components/
│   ├── Navbar.tsx                # Navigation responsive avec scroll-effect
│   ├── Footer.tsx                # Pied de page
│   └── ProductCard.tsx           # Carte produit réutilisable
├── lib/
│   └── supabase.ts               # Clients Supabase (public + admin)
├── types/
│   └── database.ts               # Types TypeScript du schéma Supabase
└── supabase/
    └── schema.sql                # Schéma SQL complet à exécuter dans Supabase
```

---

## Installation & démarrage

### 1. Créer le projet Supabase

1. Créez un compte sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Dans **SQL Editor**, exécutez le contenu de `supabase/schema.sql`
4. Récupérez vos clés dans **Settings > API**

### 2. Configurer les variables d'environnement

```bash
cp .env.local.example .env.local
```

Renseignez votre `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_anon_key
SUPABASE_SERVICE_ROLE_KEY=votre_service_role_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=votre_mot_de_passe_admin
```

### 3. Lancer le projet

```bash
npm install
npm run dev
```

Le site est accessible sur [http://localhost:3000](http://localhost:3000).

---

## Pages du site

| URL | Description |
|-----|-------------|
| `/` | Accueil — hero, avantages, produits vedettes, témoignages |
| `/produits` | Catalogue avec filtres par catégorie |
| `/produits/[slug]` | Fiche produit détaillée |
| `/a-propos` | Histoire et valeurs de l'entreprise |
| `/faq` | Questions fréquentes en accordéon |
| `/contact` | Formulaire de contact et demande de devis |
| `/admin` | Tableau de bord (protégé par mot de passe) |
| `/admin/products` | Créer / modifier / supprimer les produits |
| `/admin/testimonials` | Publier ou masquer les avis clients |
| `/admin/contacts` | Consulter et traiter les demandes reçues |

---

## Ajouter des produits

### Via l'interface admin

1. Allez sur `/admin` et connectez-vous avec votre `ADMIN_PASSWORD`
2. Cliquez sur **Produits → Ajouter un produit**
3. Remplissez le formulaire (nom, prix, catégorie, image, etc.)

### Via Supabase SQL

```sql
insert into products (name, slug, description, price, power_watts, category_id, featured, in_stock)
values (
  'Panneau Solaire 400W Monocristallin',
  'panneau-400w-monocristallin',
  'Panneau haute performance avec cellules PERC. Rendement jusqu''à 21,4 %.',
  349.00,
  400,
  (select id from categories where slug = 'panneaux-solaires'),
  true,
  true
);
```

### Images produits

- Stockez vos images dans **Supabase Storage** (bucket `products`)
- Ou utilisez une URL externe (Cloudinary, Unsplash, etc.)
- L'URL complète va dans le champ `image_url`

---

## Personnalisation

### Couleurs

Modifiez `tailwind.config.ts` pour changer la palette :

```ts
colors: {
  solar: {
    400: "#fbbf24",  // or ambré clair
    500: "#f59e0b",  // or ambré principal
    600: "#d97706",  // or ambré foncé
  }
}
```

### Informations entreprise

Mettez à jour dans :
- `components/Navbar.tsx` — nom et logo
- `components/Footer.tsx` — coordonnées, réseaux
- `app/layout.tsx` — métadonnées SEO
- `app/a-propos/page.tsx` — contenu

---

## Déploiement

### Vercel (recommandé)

```bash
npm install -g vercel
vercel
```

Ajoutez vos variables d'environnement dans le dashboard Vercel.

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Sécurité

- L'espace admin est protégé par cookie `httpOnly` (session 8h)
- La `SUPABASE_SERVICE_ROLE_KEY` n'est jamais exposée côté client
- Les politiques RLS Supabase limitent l'accès public en lecture seule
- Le formulaire de contact valide les champs côté client et serveur
