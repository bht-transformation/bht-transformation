# Design für Analoger Aktivismus

Die Seite dokumentiert ein studentisches Projekt über demokratische Beteiligung
im Arbeitsalltag. Die Projektübersicht führt zu den drei Semesterberichten.
Das dritte Semester führt weiter zum Hauptmenü der KMU-Toolbox.

## Gestaltung

- Typografische Hierarchie mit Brevia Black für Titel und Open Sans für Text.
- Creme ist der Grundton. Inhaltsbereiche mit Karten können auf einer dunkleren
  Cremefläche stehen. Karten sind heller und haben leicht gerundete Ecken.
- Orange und Rosa prägen die schrägen Titelbalken. Blau und Grün kommen als
  Akzente hinzu. Kursdaten und Kategorien stehen in lesbarer Satzschrift.
- Ein farbiger oberer Streifen kann eine Karte kennzeichnen. Projektfotos führen
  die Interventionskarten. Aussagen aus dem Netzwerk stehen auf einer hellen
  Zitatkarte neben der Abschnittsüberschrift.
- Die passgenauen Schwarz-Weiß-Freisteller und farbigen Konturen stammen aus der
  Projektgestaltung. Bildunterschriften geben den öffentlichen Projektkontext an.

## Komponenten

- Inhaltskarten teilen sich einen Radius, eine helle Fläche und gemeinsame
  Abstände aus `tokens.css`. Dünne cremefarbene Linien können Inhalte innerhalb
  einer Karte oder Liste trennen.
- Primäre Links und Weiterleitungen sind dunkel gefüllt. Sekundäre Aktionen
  können als Textlink oder helle Schaltfläche erscheinen. Jeder interaktive
  Zustand hat einen sichtbaren Tastaturfokus.
- Ausschnitt, Platzierung und Reihenfolge der Inhalte folgen jedem Semester.
  Mehrspaltige Abschnitte wechseln auf kleinen Geräten zu einer Spalte.

## Bewegung

Die vorhandenen Motive und Abschnitte werden dezent eingeblendet. Bei reduzierter
Bewegung stehen sie sofort sichtbar auf der Seite. Die Zitatnavigation wird
manuell bedient.

## Tokens

`tokens.css` enthält die Farben, Schriften, Abstände und Radien. `style.css`
setzt sie in den Seiten und Komponenten ein.
