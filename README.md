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

## Structure

```
app/
  layout.tsx      # métadonnées FR + favicon logo
  page.tsx        # assemblage des sections
  globals.css     # thème (couleurs du logo : marine #1B2A6B, vert #5BBF2A, cyan #00AEEF)
components/
  Navbar.tsx      # nav fixe + menu mobile
  Hero.tsx        # Three.js + GSAP
  Services.tsx    # 4 services avec photos
  About.tsx       # photos équipe + compteurs
  Process.tsx     # 4 étapes (commande → livraison)
  Pricing.tsx     # 3 formules
  Contact.tsx     # formulaire FormSubmit
  Footer.tsx
lib/
  useReveal.ts    # hook GSAP ScrollTrigger réutilisable
```

## Personnalisation rapide

- **Tarifs** : `components/Pricing.tsx` (tableau `plans`)
- **Email destinataire** : constante `EMAIL` dans `components/Contact.tsx`
- **Téléphone / zone de service** : `components/Contact.tsx`
- **Photos** : `public/assets/images/`
