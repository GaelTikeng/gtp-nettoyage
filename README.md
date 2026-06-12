# GTP Nettoyage Expert Inc. — Site web

Site vitrine moderne pour services de pressing, blanchisserie et nettoyage professionnel. Construit avec Next.js 16, Tailwind CSS 4, GSAP (ScrollTrigger) et Three.js.

## Démarrage

> **Important :** `node_modules` doit être réinstallé après la refonte.

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Fonctionnalités

- **Hero animé** : bulles 3D Three.js avec parallaxe souris + entrée GSAP
- **Animations au scroll** : GSAP ScrollTrigger sur toutes les sections (hook `lib/useReveal.ts`)
- **Compteurs animés** dans la section À propos
- **100 % responsive** : menu mobile, grilles adaptatives, bulles allégées sur mobile
- **Accessibilité** : respecte `prefers-reduced-motion`
- **Commandes par email** : formulaire envoyé à `gael@nyota.ltd` via [FormSubmit.co](https://formsubmit.co) (sans backend)

## FormSubmit — activation requise

Au **premier envoi** du formulaire, FormSubmit envoie un email d'activation à `gael@nyota.ltd`. Cliquer le lien de confirmation une seule fois ; tous les envois suivants arriveront directement dans la boîte mail.

## Pages (App Router)

| Route | Contenu |
|---|---|
| `/` | Accueil : hero Three.js, aperçu services, points forts, témoignages |
| `/services` | Services détaillés, clientèle, FAQ |
| `/a-propos` | Histoire, mission/vision/valeurs, équipe, témoignages |
| `/processus` | 4 étapes, garanties, FAQ pratique |
| `/tarifs` | 3 formules, garanties, FAQ facturation |
| `/contact` | Formulaire FormSubmit, FAQ contact |

Chaque page a son `metadata` SEO, un `PageHero` animé (GSAP), et une transition d'entrée (`app/template.tsx`).

## Structure

```
app/
  layout.tsx        # Navbar + Footer partagés, métadonnées FR
  template.tsx      # transition animée entre pages
  page.tsx          # accueil
  services|a-propos|processus|tarifs|contact/page.tsx
  globals.css       # thème (marine #1B2A6B, vert #5BBF2A, cyan #00AEEF)
components/
  Navbar.tsx        # nav fixe, état actif par route, menu mobile
  PageHero.tsx      # entête de page animée (fil d'Ariane)
  Hero.tsx          # Three.js + GSAP (accueil)
  Services.tsx      # cartes services (mode preview sur l'accueil)
  ServiceDetails.tsx# sections détaillées alternées
  Strengths.tsx     # 9 points forts
  Clientele.tsx     # types de clients
  Story.tsx         # histoire + mission/vision/valeurs
  About.tsx         # photos équipe + compteurs animés
  Process.tsx       # 4 étapes
  Guarantees.tsx    # garanties
  Pricing.tsx       # 3 formules
  Testimonials.tsx  # témoignages
  Faq.tsx           # accordéon réutilisable
  CtaBand.tsx       # bandeau d'appel à l'action
  Contact.tsx       # formulaire FormSubmit
  Footer.tsx
lib/
  useReveal.ts      # hook GSAP ScrollTrigger réutilisable
```

## Personnalisation rapide

- **Tarifs** : `components/Pricing.tsx` (tableau `plans`)
- **Email destinataire** : constante `EMAIL` dans `components/Contact.tsx`
- **Téléphone / zone de service** : `components/Contact.tsx`
- **Photos** : `public/assets/images/`
