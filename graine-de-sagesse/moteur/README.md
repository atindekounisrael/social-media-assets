# Moteur d'animation Graine de Sagesse

Dessin animé 2D 4:3 (1440 × 1080, 30 i/s), outils gratuits uniquement.

1. Dans un dossier de travail, copier `moteur/`, créer `voix/` et `out/`, puis :
   `npm i @napi-rs/canvas` et `pip install --break-system-packages soundfile kokoro-onnx faster-whisper scipy`
2. Voix : `voix/kokoro.onnx` (huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX, onnx/model.onnx), `voix/voices.bin`
   (github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0, voices-v1.0.bin), `voix/wh/` (Systran/faster-whisper-small :
   config.json, tokenizer.json, vocabulary.txt, model.bin). En cas de code 429, attendre 12 s et réessayer.
3. `tts.py` écrit les répliques (liste L) dans voix/lNN.wav ; `check.py` les transcrit ; `retake.py` teste d'autres prises.
   La réplique du grand-père est ralentie dans mix.py (facteur 0,86).
4. `mix.py` : musique originale (balafon), mixage, `timing.json`. Les index de `sad`, `out[...]` et `gap` dépendent du scénario.
5. `film.js` : personnages (CH, head, person), décors (BG), scènes (S), sous-titres (CUT). Chemin du logo à adapter.
   `node film.js sheet planche.jpg 1,5,9 3` puis `node film.js r a.mp4 0 .5` et `node film.js r b.mp4 .5 1`, concat et ajout du son.

Personnages de la série : Kofi (8 ans, uniforme kaki, sac orange), maman Awa (foulard orange, haut orange, pagne vert),
Papi (calotte verte, barbe blanche, boubou crème).

## Version 2 (depuis le 01/01/2027) : `moteur.js` + un dossier par épisode
`film.js`, `tts.py` et `mix.py` restent ceux du 31/12/2026. Pour un nouvel épisode, partir de `episodes/<dernier jour>/` :
- `tts.py` : répliques (liste L) ; teste plusieurs prises et garde la mieux comprise. Voix : nar, mam, pap, kof (voix d'enfant). Hauteur déjà corrigée.
- `mix.py` : réglages en tête (`gap`, `TRISTE`, `TEMPO`, `CARILLON`, `DJEMBE`) ; adapter aussi les index des bruitages (choc, applaudissements). Écrit `timing.json`.
- `episode.js` : `CUT` (sous-titres coupés par `|`) et scènes `S.push({t0,t1,f(t,u,a)})`.
- Rendu : copier `moteur.js` et les 3 fichiers dans le dossier de travail, puis `LOGO=<logo> EP=episode.js node moteur.js sheet planche.jpg 1,5,9 3`,
  `node moteur.js r a.mp4 0 .5` et `node moteur.js r b.mp4 .5 1`, concat, son avec `-af volume=-1.3dB`. Vignette : `node moteur.js still mini.jpg 2.75`.
- faster-whisper : lui donner un tableau audio (soundfile), pas un chemin de fichier (erreur `metadata_errors`).

Personnages ajoutés : papa (barbe, chemise verte), mamie (foulard vert, lunettes, robe bordeaux), aminata (tresses à perles, jupe wax).
Kofi : `fete:1` = tunique wax orange. Poses : `pose:'assis'` avec `legs` réduit, `pose:'genoux'`. Coude vers le bas : `br:-1` (droite), `bl:1` (gauche).
Décors ajoutés : fete (2700 px), nuit, recit (classe), baobab. Accessoires : graine, voiture, roue, cadeau, fauteuil, fanions, conf, dos (élève de dos), bulle, halo.

## Ajouts du 02/01/2027
Personnage : yao (coupe haute, maillot bleu n° 7, short marine ; voix `yao`). Voix de mamie : `mami`. Sous-titres bleus pour Yao, roses pour Mamie.
Décors : terrain (2900 px : boutique, mur peint, but en bois), veranda. Accessoires : ballon, chiffon (ballon de tissus), camion, cerf (cerf-volant), tambour, cube, ours, tabouret, eclats, potFleur.
`mid:top=>…` dans `person` dessine un objet tenu contre le ventre, sous les mains. Écran partagé en diagonale : scène 5 de l'épisode 2027-01-02.
Prononciation : « Yao, lui » ou « Yao + verbe » en début de phrase est parfois mal compris ; une virgule ou un point d'exclamation après le prénom aide.
