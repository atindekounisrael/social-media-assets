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
