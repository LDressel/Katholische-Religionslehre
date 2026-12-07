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
    {
      stufe: 8,
      sequenzen: [
        { nr: 1, titel: "Aus Freundschaft wird Liebe", eintraege: [] },
        { nr: 2, titel: "Weisungen der Bibel", eintraege: [] },
        { nr: 3, titel: "Schöpfung – Geschenk und Verantwortung", eintraege: [] },
        { nr: 4, titel: "Nachfolge – heute aus dem Geist Jesu leben", eintraege: [] },
        {
          nr: 5,
          titel: "Rassismus und Diskriminierung – unvereinbar mit der Botschaft Jesu",
          eintraege: [
            { titel: "Denken in Schubladen", stunde: "Stunde 1", art: "Lernseite", pfad: "kr8/sequenz-5-rassismus/denken-in-schubladen/", text: "„Wer ist wer?“, Klischee – Vorurteil – Diskriminierung, Sortierspiele, Fälle, Exit-Ticket." },
            { titel: "Ausgegrenzt – Mobbing und Rassismus", stunde: "Stunde 2", art: "Lernseite", pfad: "kr8/sequenz-5-rassismus/ausgegrenzt/", text: "Hilfsangebote, „Ist das Mobbing?“, Exit-Ticket." },
            { titel: "Judenfeindschaft gestern und heute", stunde: "Stunde 3", art: "Lernseite", pfad: "kr8/sequenz-5-rassismus/judenfeindschaft/", text: "Stolpersteine, Antijudaismus, Antisemitismus, Pogromnacht 1938, heute – mit Lesechecks." },
            { titel: "Die Shoa – Anne Franks Geschichte", stunde: "Stunde 4", art: "Lernseite", pfad: "kr8/sequenz-5-rassismus/anne-frank/", text: "Was ist die Shoa? Vier Gruppentexte zu Anne Franks Leben, Hinterhaus online." },
            { titel: "Jesus holt Menschen in die Mitte", stunde: "Stunde 5", art: "Lernseite", pfad: "kr8/sequenz-5-rassismus/jesus-holt-in-die-mitte/", text: "Geschichten-Check zu Mk 5 und Mk 2, Exit-Ticket." },
            { titel: "Projekt: Gemeinsam gegen Ausgrenzung", stunde: "Stunde 6–7", art: "Projekt", pfad: "kr8/sequenz-5-rassismus/projekt/", text: "Projektpass, Versöhnungsprojekte, Stationen, Bewertungsraster, Galerierundgang." }
          ]
        }
      ]
    },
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
