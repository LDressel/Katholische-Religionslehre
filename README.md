# Katholische-Religionslehre

Lernseiten für den katholischen Religionsunterricht an der Mittelschule – nach Jahrgangsstufen und Sequenzen geordnet.

**Hub:** https://ldressel.github.io/Katholische-Religionslehre/

## Ordnerstruktur

```
index.html                 Hub (Startseite)
assets/
  kr.css                   gemeinsames Design (Navy/Orange/Hellblau)
  hub-daten.js             Inhaltsverzeichnis des Hubs – hier neue Seiten eintragen
kr5/ … kr10/               eine Ordnerebene pro Jahrgangsstufe
  sequenz-N-thema/         ein Ordner pro Sequenz
    seitenname/index.html  eine Lernseite pro Ordner
```

Beispiel: `kr9/sequenz-2-kirche/kirchenaemter/` → https://ldressel.github.io/Katholische-Religionslehre/kr9/sequenz-2-kirche/kirchenaemter/

## Neue Lernseite hinzufügen

1. Ordner nach dem Schema `krJ/sequenz-N-thema/seitenname/` anlegen und die Seite als `index.html` hineinlegen.
2. In `assets/hub-daten.js` bei der Jahrgangsstufe und Sequenz einen Eintrag ergänzen (`titel`, `stunde`, `art`, `pfad`, `text`).
3. Gemeinsames Design einbinden: `<link rel="stylesheet" href="../../../assets/kr.css">`.

Direktlinks auf eine Jahrgangsstufe: `…/Katholische-Religionslehre/#kr9`.
Direktlinks auf einen Reiter einer Lernseite: `…/kirchenaemter/#hilfe` (auch `#aemter`, `#weihe`, `#check`).

## Inhalte

| Jgst. | Sequenz | Seite |
|---|---|---|
| 9 | 2 Kirche – Gemeinschaft mit Auftrag | Stunde 1: Wer macht was? – Ämter in der Kirche (`kr9/sequenz-2-kirche/kirchenaemter/`) |
