// T1 article split into swipeable carousel slides.
// Source: https://www.20min.ch/de/story/schrauben-im-schaedel-koepfler-in-den-pool-max-19-ueberlebt-doppelten-genickbruch-103593699
const STORY_SLIDES = [
  {
    image: 'https://image.20min.ch/2026/06/30/eb5736a9-27b5-484a-9e64-5bdaff3d8784.jpg?auto=format%2Ccompress%2Cenhance&fit=max&w=1200&h=1200&rect=0%2C0%2C4000%2C2667&s=69a576ecc952afc5772f8777ccdedc5d',
    label: 'Schweiz',
    text: 'Doppelter Genickbruch: Max (19) überlebt Köpfler in den Pool',
  },
  {
    image: 'https://image.20min.ch/2026/06/30/eb5736a9-27b5-484a-9e64-5bdaff3d8784.jpg?auto=format%2Ccompress%2Cenhance&fit=max&w=1200&h=1200&rect=0%2C0%2C4000%2C2667&s=69a576ecc952afc5772f8777ccdedc5d',
    label: 'Der Unfall',
    text: 'Max, 19, springt auf Mallorca kopfüber in einen nur 60–80 cm tiefen Hotelpool. Es sollte ein entspannter Urlaub mit Freunden werden – stattdessen durchfährt ihn sofort ein Schock.',
  },
  {
    image: 'https://image.20min.ch/2026/06/30/2e56f7b7-8dd7-4df6-b458-d1a38a7fe271.jpg?auto=format%2Ccompress%2Cenhance&fit=max&w=1200&h=1200&rect=0%2C0%2C4000%2C2667&s=754860874a3ab030aec0f14759001532',
    label: 'Die Diagnose',
    text: 'Bruch des 1. und 7. Halswirbels – ein doppelter Genickbruch. Zum Glück bleibt das Rückenmark unverletzt, keine Nerven- oder Rückenmarksschäden.',
  },
  {
    image: 'https://image.20min.ch/2026/06/30/2e56f7b7-8dd7-4df6-b458-d1a38a7fe271.jpg?auto=format%2Ccompress%2Cenhance&fit=max&w=1200&h=1200&rect=0%2C0%2C4000%2C2667&s=754860874a3ab030aec0f14759001532',
    label: 'Die Behandlung',
    text: 'Ein Halo-Fixateur wird angebracht: vier Titanschrauben im Schädel, verbunden über Metallstäbe mit einer Weste. Max muss ihn drei bis vier Monate tragen.',
  },
  {
    image: 'https://image.20min.ch/2026/06/30/eb5736a9-27b5-484a-9e64-5bdaff3d8784.jpg?auto=format%2Ccompress%2Cenhance&fit=max&w=1200&h=1200&rect=0%2C0%2C4000%2C2667&s=69a576ecc952afc5772f8777ccdedc5d',
    label: 'Social-Media-Reaktion',
    text: 'Ein TikTok-Video von Max erreicht 3,7 Millionen Views. Besonders berührt haben ihn Nachrichten von anderen Betroffenen – manche sitzen im Rollstuhl oder lagen im Koma.',
  },
  {
    image: 'https://image.20min.ch/2026/06/30/2e56f7b7-8dd7-4df6-b458-d1a38a7fe271.jpg?auto=format%2Ccompress%2Cenhance&fit=max&w=1200&h=1200&rect=0%2C0%2C4000%2C2667&s=754860874a3ab030aec0f14759001532',
    label: 'Erholung & Fazit',
    text: 'Zurück in Lübeck schwimmt Max wieder – nur kopfüber springt er nie mehr. Heute nimmt er konsequent die Leiter.',
  },
  {
    isCta: true,
    label: '20 Minuten',
    ctaTitle: 'Ganzen Artikel lesen',
    url: 'https://www.20min.ch/de/story/schrauben-im-schaedel-koepfler-in-den-pool-max-19-ueberlebt-doppelten-genickbruch-103593699',
  },
];
