# Brass de pouet

Une fanfare interactive sur une seule page, avec six musiciens dessinés en SVG : sousaphone, trompette, trombone, saxophone, batterie et tuba. Clique sur un musicien pour couper ou réactiver son instrument. Les animations suivent les notes. La page propose un morceau de démonstration de douze mesures, une lecture en boucle, un réglage du volume, une navigation dans le morceau et le chargement local de fichiers MIDI avec attribution des pistes.

## Lancer le site

Nécessite Node.js 20 ou une version ultérieure. Aucune dépendance à installer ni compilation à effectuer.

```sh
npm run dev
```

Ouvre http://localhost:5173. Lance `npm test` pour vérifier le lecteur MIDI et la programmation de la lecture audio. La variable `PORT` permet de changer le port local.

## Charger ton morceau

Clique sur **Charger un fichier MIDI** ou dépose un fichier `.mid` / `.midi` dans la zone prévue. Les fichiers restent dans la mémoire du navigateur. Les formats MIDI standard 0 et 1 sont pris en charge, y compris plusieurs canaux dans une même piste, les changements de tempo, le statut implicite des événements, la vélocité et la pédale de maintien. Les fichiers sont limités à 10 Mo, 250 000 événements et une heure.

Le canal 10 est réservé aux percussions. Pour les autres canaux, le lecteur cherche les noms et abréviations en français et en anglais dans le libellé de la piste, sans tenir compte des majuscules. Il reconnaît par exemple « Saxo alto », « TenorSax », « Batt. 2 », « Rock Drumkit », « Tpt. 1 » ou « Souba ». Sans correspondance, il utilise le programme General MIDI, puis l’ordre des pistes.

Si plusieurs pistes utilisent le programme Tuba (58) et qu’aucune piste n’est attribuée au souba, le lecteur propose au souba celle dont la note médiane est la plus grave. En cas d’égalité ou si cette piste est explicitement nommée « Tuba », il conserve les attributions. Tu peux les modifier dans **Répartir les pistes**.

Le site tente de lancer la lecture automatiquement. Si le navigateur bloque le son, appuie une fois sur le bouton de lecture. Le chargement d’un MIDI démarre la lecture lorsque le son est autorisé ; chaque morceau se répète automatiquement. La barre d’espace lance ou met en pause la lecture lorsque la page a le focus. Chaque musicien est un bouton accessible au clavier, et les préférences de réduction des animations sont respectées.

## Son et limites

Le son est synthétisé localement avec Web Audio : chaque cuivre a son propre timbre et les percussions sont également synthétisées. Les sons sont stylisés, sans échantillons d’orchestre. Les variations continues de hauteur, l’automatisation de l’expression et du volume, les effets et les changements de programme en cours de piste ne sont pas reproduits ; chaque piste ou canal utilise le son du musicien qui lui est attribué. Les fichiers au format 2 ou utilisant le code temporel SMPTE doivent être réexportés au format 0 ou 1, avec une mesure du temps en pulsations. La polyphonie est limitée à 128 voix simultanées. La lecture en arrière-plan peut être interrompue si le navigateur ralentit ou suspend l’onglet.

Seul le chargement facultatif des polices Google Fonts utilise le réseau ; les polices du système servent de remplacement.

## Hébergement

Le site utilise des chemins relatifs. Pour l’héberger, sers `index.html`, `src/` et `public/` comme fichiers statiques. Le serveur fourni est destiné au développement local.

Sur GitHub Pages, sélectionne **Settings → Pages → Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`. Chaque envoi sur `main` met à jour le site.
