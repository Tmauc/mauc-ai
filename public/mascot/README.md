# Neko : la mascotte pour le web (profil `web-follow`)

Dossier autonome, à copier dans les fichiers statiques d'un site (`public/mascot/` sous Astro, Next.js ou Vite).

- `mascot.js` : le composant `<mascot-view>`, qui s'enregistre tout seul au chargement. Il trouve son bundle à côté de lui.
- `mascot.d.ts` : ses types, pour un projet TypeScript.
- `bundle-d44956fffa/` : le chat et ses animations. Le nom contient le hash du contenu.
- `index.html` : une démo sur trois fonds.

## Utilisation

```html
<script type="module" src="/mascot/mascot.js"></script>
<mascot-view skin="A-COL-013" form="A" clip="idle" style="width:160px;height:160px"></mascot-view>
```

Sous Astro, ajoute `is:inline` sur la balise `<script>`.

Pour les types, ajoute dans le projet : `/// <reference path="../public/mascot/mascot.d.ts" />`. Le chemin est relatif au fichier qui contient la ligne.

Le fond est transparent. Au repos, le chat enchaîne des variations au hasard toutes les 1,5 à 4 s. Un clic le fait réagir.

## Attributs

- `src` : URL d'un autre bundle. Par défaut, celui livré à côté de `mascot.js`.
- `facing="left"` : le chat regarde à gauche. Avec un profil sans vues gauches, il est retourné en miroir.
- `paused` : l'animation se fige.
- `interactive="false"` : un clic ne déclenche plus de réaction. Utile si la mascotte se déplace ou ouvre autre chose.
- `follow="pointer"` : le chat suit le pointeur en volant. Il décolle quand le pointeur s'éloigne, ondule en vol, le suit même en arrière (sans se retourner pour l'instant), puis se pose dessus. Il se pose sur place quand le pointeur quitte la page. Il faut un profil qui garde le vol (`web-follow`, `full`). Pour qu'il traverse toute la page, mets la vue dans un `<mascot-stage follow="pointer">` (un canevas plein écran). Seule, la vue le garde dans sa propre boîte.
- `motion="always"` : anime même si le visiteur a demandé de réduire les animations. Sans cet attribut, ce visiteur voit le poster, une image fixe, et le moteur ne se charge pas.

## Piloter depuis la page

```js
const neko = document.querySelector("mascot-view");
neko.trigger("joy"); // ou "surprise", "tap" (ce que garde le profil)
neko.follow(event.clientX, event.clientY); // vole jusqu'à ce point de la page (profil avec vol)
neko.stopFollowing(); // se pose où il est
neko.addEventListener("mascot-state", (e) => console.log(e.detail.from, "→", e.detail.to));
```

Les appels faits avant le chargement sont mis en file, puis joués dès que le chat est prêt.

Événements : `mascot-ready`, `mascot-state`, `mascot-event`, `mascot-error`.

## Cache

- `bundle-d44956fffa/` : à servir en `Cache-Control: public, max-age=31536000, immutable`. Un nouvel export crée un nouveau dossier.
- `mascot.js` : à servir avec un cache court, ou revalidé. C'est lui qui pointe vers le bon bundle.

Pendant le chargement, le poster (`poster.webp`, environ 17 Ko) s'affiche à la place exacte du chat.

## Refaire l'export

Dans le dépôt du moteur : `pnpm export:web web-follow`. Les profils sont dans `exports/*.toml`. Chacun choisit les états gardés, les vues gauches, la taille des sprites et des pages d'atlas, et la taille du poster.
