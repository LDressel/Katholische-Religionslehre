/*
  Inhalte des Hubs – hier neue Lernseiten eintragen.

  Aufbau:
    jahrgangsstufen → sequenzen → eintraege

  Ein Eintrag braucht:
    titel  – Name der Lernseite
    stunde – z. B. "Stunde 1"
    art    – "Lernseite", "Quiz", "Material" … (frei wählbar)
    pfad   – Ordner der Seite, relativ zum Hub, mit "/" am Ende
             Schema: krJ/sequenz-N-thema/seitenname/
    text   – (optional) kurze Beschreibung
*/
window.HUB = {
  titel: "Katholische Religionslehre",
  untertitel: "Lernseiten für den Unterricht – nach Jahrgangsstufen und Sequenzen geordnet.",
  jahrgangsstufen: [
    { stufe: 5, sequenzen: [] },
    { stufe: 6, sequenzen: [] },
    { stufe: 7, sequenzen: [] },
    { stufe: 8, sequenzen: [] },
    {
      stufe: 9,
      sequenzen: [
        { nr: 1, titel: "Christliches Menschenbild", eintraege: [] },
        {
          nr: 2,
          titel: "Kirche – Gemeinschaft mit Auftrag",
          eintraege: [
            {
              titel: "Wer macht was? – Ämter in der Kirche",
              stunde: "Stunde 1",
              art: "Lernseite",
              pfad: "kr9/sequenz-2-kirche/kirchenaemter/",
              text: "Ämterkarten von Papst bis Gemeindereferentin, Weihestufen, Hilfekarten und Exit-Ticket „Wer bin ich?“."
            }
          ]
        },
        { nr: 3, titel: "Jesus – der Christus der Verkündigung", eintraege: [] },
        { nr: 4, titel: "An Grenzen stoßen – Leid und Tod", eintraege: [] },
        { nr: 5, titel: "Fit für den Quali", eintraege: [] }
      ]
    },
    { stufe: 10, sequenzen: [] }
  ]
};
