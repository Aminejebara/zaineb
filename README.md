# Présentation — Détecter et analyser les écarts de planification

Exposé BTS Comptabilité (Zayneb) : méthodes des 5 Pourquoi et d’Ishikawa.
React + Vite + Motion, thème jaune / noir / blanc, 19 slides animées.

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version statique dans dist/
npm run preview  # tester la version construite
```

## Pendant la présentation

| Touche | Action |
| --- | --- |
| `→` `Espace` `Entrée` `PageDown` | étape / slide suivante (compatible télécommande) |
| `←` `PageUp` | étape / slide précédente |
| `F` | plein écran |
| `G` | vue d’ensemble (cliquer une slide pour y aller) |
| `Échap` | fermer la vue d’ensemble |
| `T` | remettre le chronomètre à zéro |
| `Début` / `Fin` | première / dernière slide |

- Les slides **12** (5 Pourquoi) et **13** (Ishikawa) se révèlent étape par étape avec `→`.
- Sur la slide 13, survoler une branche la met en évidence.
- Sur la slide 2, cliquer une partie du plan y mène directement.
- L’URL garde la slide courante (`#7`), pratique pour reprendre après un rechargement.
- Le canevas est en 1920×1080 et s’adapte à n’importe quel écran (16:9 recommandé).

## Structure

- `src/App.jsx` — moteur : navigation, étapes, rideau de transition, chargement
- `src/components/` — effets (texte découpé, compteurs, cartes 3D, curseur, fond animé, HUD)
- `src/slides/` — contenu des slides (`index.js` liste l’ordre, les thèmes et les étapes)
