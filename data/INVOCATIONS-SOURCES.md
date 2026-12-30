# Sources de la partie « Invocations »

Recueil : **Hisn al-Muslim** (« La Citadelle du musulman ») de Saïd ibn Ali ibn Wahf al-Qahtani.

| Élément | Source |
|---|---|
| Texte arabe et audio (Hamad ad-Duraihim) | hisnmuslim.com, via https://github.com/rn0x/Adhkar-json (l'audio est lu à distance) |
| Références, degrés, versions du soir | https://github.com/asellam/hisnelmuslim (ressaisie de l'édition imprimée, licence MIT) |
| Traduction française | édition arabe-français « La Citadelle du musulman » (dépôt kiwifu/la-citadelle-du-musulman ; diffusion gratuite, vente interdite) |
| Passages du Coran | `data/quran.json` de l'application (texte uthmani, traduction Hamidullah) |

- Le texte arabe a été comparé automatiquement entre les éditions. Il n'a pas été réécrit : les consignes et les récits ont été séparés de la partie à réciter.
- 28 traductions ont été rédigées pour l'application (absentes ou abrégées dans l'édition française). Elles sont signalées à l'écran.
- Les simples conseils et les hadiths qui ne se récitent pas n'ont pas été repris.
- Le degré indiqué résume la note de l'édition arabe, affichée en entier sous chaque invocation.

## Format (`data/invocations.json`)
Liste de chapitres `{n, th, fr, ar, v}` ; `n` commence à 1001. Chaque invocation : `[arabe, français, {…}]` avec
`a` fichier audio, `h` consigne, `q` passage du Coran, `o` mots facultatifs, `t` traduction de l'application,
`i` l'audio lit aussi la consigne, `m` audio du matin, `r` référence arabe, `c` recueils, `d` degré.
La progression est enregistrée par numéro d'ordre : n'ajouter une invocation qu'à la **fin** d'un chapitre.

## Correcteur au micro (mesuré le 30/12/2026)
Sur 47 à 48 enregistrements d'invocations (Hamad ad-Duraihim), le modèle entraîné sur le Coran reconnaît 77 % des mots, le modèle arabe général Whisper « base » 94 %, et 96 % en tenant compte des mots collés ou coupés. L'application utilise donc le second pour les invocations.
Un petit mot isolé (3 lettres ou moins) mal reconnu est signalé en orange sans arrêter la lecture. Non mesuré : une voix d'apprenant, un iPhone réel, les voyelles courtes.
