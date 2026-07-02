# 20 Minuten — Vertikales Storytelling Prototyp

Klickbarer Prototyp der mobilen 20-Minuten-Startseite. Der erste Teaser (T1) verhält
sich anders als die übrigen: Das Teaserbild ist ein horizontal swipebares Karussell
(Bild für Bild wie bei einem Instagram-Mehrbild-Post) — es öffnet sich nicht, wird
nicht grösser, man muss nichts anklicken. Man wischt direkt im Bild durch die
Story-Inhalte, während Headline/Kategorie darunter an Ort und Stelle bleiben.

Farben/Layout sind vom echten 20min.ch (mobile Ansicht) abgenommen: heller
Hintergrund, dunkler Text, Blau als Akzentfarbe (`#2659ff`) — nicht Rot/Dunkel.

Kein Build-Schritt, keine Abhängigkeiten — plain HTML/CSS/JS.

## Lokal starten

```bash
python3 -m http.server 8000
```

Alternative: `npx serve .`

Dann im Browser: `http://localhost:8000/index.html`

## Auf dem Handy testen (gleiches WLAN)

1. LAN-IP des Rechners ermitteln, z. B. auf macOS:
   ```bash
   ipconfig getifaddr en0
   ```
2. Auf dem Handy (im selben WLAN) im Browser öffnen:
   `http://<LAN-IP>:8000/index.html`

`file://` funktioniert für einen schnellen Desktop-Check, für Touch-Events auf einem
echten Gerät sollte aber immer über den lokalen Server (`http://`) getestet werden.

## Bedienung des T1-Karussells

- **Horizontal im Bild ziehen**: nächstes/vorheriges Bild (Snap-back falls zu kurz
  gezogen). Die kleinen Punkte oben im Bild zeigen die Position.
- **Vertikal ziehen**: normales Scrollen des Feeds, wird nicht vom Karussell abgefangen.
- **Tap** auf das Bild macht bewusst nichts — genau wie bei einem Instagram-Post im
  Feed, wo nur das Wischen die Bilder wechselt.
- Letzte Slide zeigt einen „Ganzen Artikel lesen“-Button, der auf den echten
  20min.ch-Artikel verlinkt.
- Headline/Kategorie/Engagement-Zeile unter dem Bild gehören zum Artikel insgesamt
  und ändern sich beim Swipen nicht (wie ein echter Instagram-Post-Text).

## Später nachzuliefern

- Echte 20-Minuten-Webfonts unter `assets/fonts/` + `@font-face` in `css/tokens.css`
  ergänzen (aktuell Platzhalter: Google Font „Inter“ statt der lizenzierten
  „Matter“-Schrift, die die echte Seite verwendet).
- Echtes Logo/Icons unter `assets/icons/` (aktuell nur eine einfache Annäherung).
- Feinschliff der Markenfarben in `css/tokens.css`, falls Nuancen abweichen.
- Hosting/CI-CD ist für diese Iteration bewusst nicht eingerichtet.
