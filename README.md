# TP Frontend — Reproduction de la page d'accueil de l'UN-CHK

Projet réalisé dans le cadre du cours **Librairie et Framework Front end**
Master **MICDA 2025-2026** — Enseignant : Dr Abdourahmane BALDÉ

## Auteur

- **Nom** : Momar GAYE
- **Email** : [momar.gaye@unchk.edu.sn](mailto:momar.gaye@unchk.edu.sn)
- **Formation** : Master MICDA 2025-2026

## Objectif

Reproduire la page d'accueil du site de l'Université numérique Cheikh Hamidou Kane
([https://www.unchk.sn](https://www.unchk.sn)) en **HTML5, CSS3 et JavaScript** natifs, sans framework.

## Technologies

- HTML5 (structure sémantique, `dialog`, attributs ARIA)
- CSS3 (variables CSS, Grid, Flexbox, responsive, `prefers-reduced-motion`)
- JavaScript (ES6+, sans bibliothèque)
- Police Rubik (Google Fonts)

## Fonctionnalités

- En-tête fixe avec menu à sous-menus et menu burger sur mobile
- Slider automatique (6 diapositives, flèches, pastilles)
- Fenêtres modales Vision / Valeurs / Axes stratégiques
- Section Actualités et Communiqués
- Section « UN-CHK en chiffres » avec compteurs animés au défilement
- Section Vie estudiantine en trois colonnes
- Pied de page avec formulaire de newsletter validé côté client
- Bouton de retour en haut de page
- Affichage adapté aux mobiles, tablettes et ordinateurs

## Structure du projet

```
unchk/
├── images/
│   ├── actualite-1.jpg
│   ├── actualite-2.jpg
│   ├── chiffres-1.png
│   ├── chiffres-2.png
│   ├── chiffres-3.png
│   ├── logo-un-chk.png
│   ├── slide-1.jpg
│   ├── slide-2.jpg
│   ├── slide-3.png
│   ├── slide-4.jpg
│   ├── slide-5.jpg
│   ├── slide-6.png
│   ├── vie-estudiantine-1.png
│   └── vie-estudiantine-2.png
├── index.html
├── script.js
├── style.css
└── README.md
```

## Lancer le projet

1. Cloner le dépôt puis ouvrir le dossier `unchk`.
2. Ouvrir `index.html` dans un navigateur (ou utiliser l'extension *Live Server* de VS Code).

Aucune installation n'est nécessaire.

## Limites connues

- Le formulaire de newsletter n'envoie aucune donnée (démonstration).
- La plupart des liens pointent vers `#`.
- Les couleurs sont approchées d'après des captures d'écran du site.

## Crédits

Contenus, textes et identité visuelle : © UN-CHK. Cette reproduction est réalisée à des fins pédagogiques uniquement.
