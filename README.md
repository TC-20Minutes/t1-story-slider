# 20 Minuten — Vertikales Storytelling

Prototyp für ein neues Feature auf der 20-Minuten-Startseite: der erste Teaser (T1)
lässt sich horizontal durchswipen wie ein Instagram-Mehrbild-Post, statt in den
Artikel klicken zu müssen.

## Struktur

```
vertikales_storytelling/
├── app_front/    Die eigentliche App (Expo/React Native, aus Figma generiert
│                 und ausgebaut). Siehe app_front/README.md zum Starten.
└── assets/       Rohmaterial: Fotos, Brand-Assets, Design-Referenzen (siehe unten).
```

`app_front/` ist der aktive Code — alles andere in diesem Ordner ist Zulieferung
dafür, kein eigener Code.

## `assets/` — wo neues Material reinkommt

```
assets/
├── brand/                    Markenmaterial (ändert sich selten)
│   ├── logo/
│   ├── fonts/                 Matter-Schrift (.otf) — noch nicht in der App verdrahtet
│   └── guidelines/            20-Minuten CI/CD-Guidelines (Referenzbilder)
├── design-references/        Figma-/Mockup-Screenshots, die genau zeigen, wie
│   │                          ein UI-Element aussehen soll
│   ├── news-feed/             Referenz für die gesamte Feed-Ansicht
│   ├── tab-bar/                Referenz für die Bottom-Tab-Bar
│   └── trending-chip/          Referenz für die Trending-Chips
└── story-content/             Rohfotos/-videos pro Artikel-Story
    └── max-genickbruch/        aktuell einziger Artikel — weitere Fotos für
                                 diese Story kommen hier rein
```

**Faustregel für neues Material:**
- Neue Fotos/Videos für eine bestehende oder neue Artikel-Story →
  `assets/story-content/<artikel-name>/` (bei neuem Artikel: Ordner mit
  sprechendem Namen einfach neu anlegen).
- Neue Figma-/Design-Referenzen für ein UI-Element → eigener Unterordner unter
  `assets/design-references/<element-name>/`.
- Logo, Fonts, offizielle Brand-Guidelines → `assets/brand/`.

Danach kurz Bescheid geben, was reingelegt wurde — der eigentliche Einbau in die
App (z. B. Fotos zuschneiden und in `app_front/assets/` verdrahten) passiert von
dort aus.

## Verlauf

Der ursprüngliche Prototyp war ein eigenständiges HTML/CSS/JS-Mockup (bevor der
echte Figma-Export als Grundlage dazukam) — der ist inzwischen entfernt, `app_front`
ist die alleinige aktive Umsetzung. Der Verlauf bleibt über die Git-Historie
nachvollziehbar.
