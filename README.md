# Mr Bricoleur — Quincaillerie, Alger Centre

Site vitrine + catalogue e-commerce léger pour la quincaillerie **Mr Bricoleur** (Alger Centre, Algérie).
Construit en **HTML5, CSS3 et JavaScript vanilla** — aucun framework, aucune dépendance, pas de React.

## Fonctionnalités

- Design premium sombre / ambre, responsive (mobile → desktop), animations au défilement
- Catalogue de 18 produits avec **vraies photos**, prix TTC en **dinars algériens (DA)**
- Recherche instantanée, filtres par rayon (outillage, peinture, plomberie, électricité, sécurité, quincaillerie) et tri (prix, notes, popularité)
- Aperçu rapide produit (modale avec caractéristiques)
- **Panier persistant** (localStorage) : quantités, suppression, sous-total en DA
- **Commande via WhatsApp** : le panier est transformé en message pré-rempli
- Formulaire de contact → WhatsApp, code promo copiable, compteurs animés
- Carte Google Maps intégrée — 12, rue Didouche Mourad, Alger Centre, 16000 Alger
- Accessibilité : navigation clavier, ARIA, `prefers-reduced-motion`, lien d'évitement

## Structure

```
index.html      → page unique (toutes les sections)
css/style.css   → styles complets (variables CSS, grid, flexbox, animations)
js/main.js      → catalogue, panier, filtres, modales, WhatsApp, animations
images/         → photos optimisées (produits + magasin)
fonts/          → polices auto-hébergées Space Grotesk & Inter (woff2)
favicon.svg     → icône du site
```

Le site est **100 % autonome** : polices et images servies localement, aucune dépendance externe
(hors carte Google Maps intégrée, chargée côté navigateur).

## Lancer le site

Aucune compilation nécessaire — c'est un site statique :

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# puis ouvrir http://localhost:8000
```

## Personnalisation rapide

- **Produits / prix** : tableau `PRODUCTS` en haut de `js/main.js`
- **Téléphone / WhatsApp / adresse** : objet `SHOP` en haut de `js/main.js` + sections contact/pied de page dans `index.html`
- **Couleurs / polices** : variables CSS dans `:root` (`css/style.css`)

## Notes

- Les prix sont fictifs mais réalistes pour le marché algérien ; à ajuster selon le stock réel.
- Le numéro `+213 555 12 34 56` est un exemple : remplacez-le par la vraie ligne du magasin.
- Photos : photos réelles de produits (catalogues fabricants/distributeurs) et photos libres de droits (Pexels) — à remplacer par les photos du magasin pour la mise en production.
