# Migration MadarisWEB-v4.2 (JS) → MadarisWeb-v4.3 (React)

> Objectif : **conversion fidèle**. Aucune fonctionnalité métier n'est ajoutée, modifiée ou supprimée.
> Ce qui change techniquement : le rendu HTML serveur (`{{TABLE_ROWS_PLACEHOLDER}}`) et les scripts DOM
> impératifs (`public/js/common.js`) deviennent des composants React + TanStack Query + Contexts.
> Ce qui ne change pas : la source de données (API 4D `4DCGI`), les URL de l'API, les clés `localStorage`,
> les libellés, les actions métier, les formats de sérialisation des rapports.

## 1. Architecture avant / après

| | v4.2 (JavaScript) | v4.3 (React) |
|---|---|---|
| Client | vues HTML rendues par le serveur + `public/js/*.js` (DOM impératif, 1651 lignes) | SPA React 19 + Vite, React Router 7, TanStack Query 5, Context API |
| Serveur | Express `.mjs`, génère des chaînes HTML | Express + TypeScript strict, renvoie **uniquement du JSON** |
| Données | proxy `fetch` vers l'API 4D `4DCGI` | **identique** (via `src/lib/fourDClient.ts`) |
| État des saisies | `localStorage` (formats `code;valeur`, séparateur `/`) | **clés et formats identiques**, exposés par des Contexts React |
| Vues | `src/views/*.html` | `client/src/pages/*` |

## 2. Correspondance des écrans

| Écran v4.2 | URL v4.2 | URL v4.3 | Page React |
|---|---|---|---|
| Modale de démarrage (MADARIS / S0-S1 / view / action) | `/`, `/menu` | `/` (+ alias `/menu`) | `pages/SetupPage` |
| Tableau des produits | `/liste` | `/liste` | `pages/ProductsListPage` |
| Vue carousel | `/consu0?view=carousel`, `/carousel` | `/carousel` (+ alias `/consu0`) | `pages/ProductsCarouselPage` |
| Appro stock 1 | `/Appro` | `/appro` | `pages/ApproPage` |
| Capture photo produit | `/photoProduit.html` | `/photos` (+ alias `/photoProduit.html`) | `pages/PhotoCapturePage` |

> `/Appro` (majuscule) reste réservé à l'**API** ; la page React est servie sur `/appro`.

## 3. Correspondance des endpoints

Les URL publiques du v4.2 sont **conservées à l'identique** (aucun client externe ne casse).
Seul le corps de réponse change de forme : HTML → JSON (obligatoire pour une SPA React).

| Endpoint v4.2 | v4.3 | Réponse |
|---|---|---|
| `GET /consu0/api/listeRayons` | idem | `["Rayon 1", ...]` (avant : texte brut) |
| `GET /consu0/api/listeFamilles?rayon=` | idem | `["Famille 1", ...]` |
| `GET /consu0/api/listeSousFamilles?rayon=&famille=` | idem | `["SousFamille 1", ...]` |
| `GET /consu0[/:filter]?page=&searchType=&searchValue=&view=` | idem | `{ title: string[], products: Product[] }` (avant : HTML, `tableRows` ou `{title, products}`) |
| `GET /Appro[/:search]?page=` | idem | `{ title: string[], articles: ApproArticle[] }` (avant : HTML) |
| `POST /Appro/save-report` | idem | `{ message }` — 400 si `fileName`/`content` manquants |
| `POST /upload-photo` (champ `photo`) | idem | texte `Photo uploaded successfully!` |
| `GET /rapport/:data` | idem | texte relayé du 4D |
| `GET /synthese/:data` | idem | texte relayé du 4D |
| `GET /depots` | idem | texte relayé du 4D |
| `GET /ListeLibre/:data` | idem | texte relayé du 4D |
| `GET /ImagesRIMSoft/*` | idem | fichiers statiques (`MADARIS_IMAGES_DIR`) |

Paramètres `contentOnly` et `view` : toujours acceptés, mais sans effet (la SPA consomme le JSON complet).

## 4. Correspondance des modules serveur

| v4.2 | v4.3 |
|---|---|
| `src/config.mjs` | `server/src/lib/config.ts` |
| `src/routes/consu0Route.mjs` | `server/src/modules/catalog/catalogActions.ts` + `catalogRepository.ts` |
| `src/routes/stock1Route.mjs` | `server/src/modules/appro/approActions.ts`, `approRepository.ts` + `server/src/modules/report/reportActions.ts`, `reportRepository.ts` |
| `src/index.mjs` (`/upload-photo`) | `server/src/modules/photo/photoActions.ts` + `photoRepository.ts` + `middlewares/uploadPhoto.ts` |
| `src/index.mjs` (`/rapport`, `/synthese`, `/depots`, `/ListeLibre`) | `server/src/modules/legacy/legacyActions.ts` + `legacyRepository.ts` |
| `src/utils/parseTabText*.mjs`, `generateTableRows*.mjs` | `server/src/lib/parseTabText.ts` (parsing → objets typés ; la génération de HTML disparaît) |
| `src/routes/listeRoute.mjs` (mort : `views/liste.html` absent) | supprimé — remplacé par `/liste` React + `/consu0` |
| `src/views/consu0_old.html`, `Archives/` | non repris (code mort) |

## 5. Correspondance du client

| v4.2 (`public/js`) | v4.3 |
|---|---|
| `common.js` → `injectStockNavAndSearch()` | `components/catalog/StockNav.tsx` |
| `common.js` → tri / colonnes / sélection / synthèse | `hooks/useTableSorting.ts`, `contexts/SettingsContext.tsx`, `contexts/SelectionContext.tsx`, `contexts/SynthesisContext.tsx` |
| `common.js` → `setupCascadingFilters()` | `components/catalog/CascadingFilters.tsx` + `hooks/useRayons/useFamilles/useSousFamilles.ts` |
| `common.js` → `saveReport()` + modale injectée | `components/common/SaveReportModal.tsx` + `hooks/useSaveReport.ts` |
| `consu0.js` / `carousel.js` → `openModal()` | `components/common/ImageModal.tsx` |
| `carousel.js` → `populateCarousel()` | `components/catalog/ProductCarousel.tsx` + `ProductCard.tsx` |
| `views/index.html` (script inline) | `pages/SetupPage/SetupPage.tsx` |
| `views/photoProduit.html` (script inline) + Cropper.js vendorisé | `pages/PhotoCapturePage/*` + `components/photo/CameraCapture.tsx` + `components/photo/CropModal.tsx` (paquet npm `cropperjs`) |

## 6. Données conservées à l'identique dans `localStorage`

| Clé | Contenu | Format |
|---|---|---|
| `selectedAction` | action choisie sur l'écran de démarrage | texte |
| `visibilityConfig` | config de visibilité par action | JSON |
| `column-<Champ>` | visibilité d'une colonne | `"true"` / `"false"` |
| `DdeStk0`, `ApproStk0`, `RestDdeStk0`, `DdeStk1` | valeur saisie | `code;valeur/code;valeur` |
| `NStk0` | nouvelle valeur + stock de référence | `code;Stk0;NStk0/...` |
| `NStk1` | nouvelle valeur + stock de référence | `code;Stk1;NStk1/...` |
| `NCasier` | nouveau casier | `code;NCasier/...` |
| `checkedItems` | articles cochés | `code/code/...` |

Les saisies déjà faites par les utilisateurs du v4.2 sont donc **reprises telles quelles** après migration.

## 7. Écarts assumés (contraints par la conversion)

1. **Port du serveur** : `APP_PORT=3310` (le client Vite occupe `3000`, comme dans le template monorepo) au lieu de `3000`.
2. **CORS** : plus de `Access-Control-Allow-Origin: *` ; le client passe par le proxy Vite en dev (voir `client/vite.config.ts`) et par la
   même origine en production (comportement utilisateur inchangé, mais sans faille).
3. **`/Appro` était cassé en v4.2** (`views/appro.html` déplacé dans `Archives/`, donc erreur 500). La page
   Appro est réimplémentée en React d'après `Archives/src - v0/views/appro.html` + `generateTableRows.mjs` :
   même colonnes, mêmes champs, même enregistrement de rapport — mais elle fonctionne désormais.
4. **Titres de tableau** : v4.2 renvoyait du HTML (`<h4 style='text-align:center'>ligne1<br>ligne2</h4>`).
   v4.3 renvoie `title: string[]` et React affiche les lignes avec un `<br>` : rendu identique, sans `dangerouslySetInnerHTML`.
5. **Navigation** : les changements de page/filtre/pagination ne rechargent plus le document (routage client).
6. **`consu0.js` / `carousel.js`** : seuls les comportements de modale d'image sont repris (le reste est du DOM impératif remplacé par React).
7. **Tri de la vue carousel** : le sélecteur « Trier... » écrivait un paramètre `?sort=` que le v4.2 ne relisait pas
   (tri sans effet). En v4.3 le tri s'applique réellement à la liste des cartes, pour les deux vues.
8. **Champ `NCasier` du carousel** : le v4.2 le déclarait en `type="number"` (impossible d'y saisir un casier
   alphanumérique comme `A12`), alors qu'il est en `type="text"` dans le tableau. Les deux vues utilisent
   désormais le même champ texte — c'est la correction d'une incohérence interne au v4.2.
9. **Module `item` du template** : les fichiers de démonstration `server/src/modules/item/*` et
   `server/tests/item/*` (exemple MySQL du template, sans rapport avec Madaris) sont remplacés par les
   modules réels de l'application, avec leurs propres tests.
10. **`server/tests/install.test.ts`** : vérifie désormais les prérequis Madaris (modèle `.env`, URL 4D, dossiers
    de travail) au lieu de la connexion MySQL, que l'application n'utilise pas.
11. **`npm run build` (serveur)** : le template lançait `db:migrate` (destructif) comme « build ». Remplacé par
    `tsc --noEmit` (vérification des types), le serveur étant exécuté via `tsx`.
12. **`/consu0` et `/Appro` restent des URL d'API** : en production Express sert le client compilé, donc la page
    React du tableau est `/liste` (comme la route `/liste` du v4.2) et la page Appro est `/appro` (minuscule).
    Le routeur Express est en `caseSensitive` pour que `/appro` (page) et `/Appro` (API) coexistent.
13. **HTTPS conservé** : le v4.2 servait l'application via `https.createServer` avec des certificats
    auto-signés (indispensable à la caméra de MADARIS-PHOTOS depuis une autre machine). Le serveur passe
    automatiquement en HTTPS si `certs/selfsigned.key` + `certs/selfsigned.crt` existent, et
    `bin/generate-certs.ts` (port de `src/scripts/generate-certs.mjs`) les génère : `npm run certs -w server`.
    Vite utilise les mêmes certificats en développement. Les certificats ne sont pas versionnés (`certs/` ignoré).

## 8. Vérifications effectuées

| Contrôle | Résultat |
|---|---|
| `npm run check-types --workspaces` | OK (client + serveur, TypeScript strict) |
| `npx biome check .` | OK (0 erreur, 0 avertissement) |
| `npm run test --workspace=server` | 28 tests Jest/Supertest au vert (parsing, catalogue, appro, rapports, installation) |
| `npm run build` | OK (client `vite build` + serveur `tsc --noEmit`) |
| Bout en bout (serveur 4D simulé) | 53 vérifications navigateur : rendu des 5 écrans, saisies `localStorage` aux formats du v4.2, restauration après rechargement, tri, masquage des 8 colonnes réglables, sélection, filtres en cascade, recherche, pagination, enregistrement des rapports (produits et appro), écran photos avec caméra simulée (flash, bascule, Cropper, envoi), service des images, mode HTTPS (serveur + Vite) |

