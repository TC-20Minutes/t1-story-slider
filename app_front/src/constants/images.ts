// Figma asset URLs (temporary, valid for 7 days)
export const images = {
  teaser1: 'https://www.figma.com/api/mcp/asset/3115077f-554c-4f15-8ebb-87f86ca65773',
  teaser2: 'https://www.figma.com/api/mcp/asset/ba8b1fd0-fe35-4939-84fc-c1da229653e3',
  teaser3: 'https://www.figma.com/api/mcp/asset/e13e0646-cc3d-41b1-bc44-df15de3383bb',
  teaser4: 'https://www.figma.com/api/mcp/asset/cb07efec-b9f1-4c72-bf4b-6a4efe93a657',
  teaser5: 'https://www.figma.com/api/mcp/asset/e986274b-9b32-4863-88b0-44da12846f66',
  // Figma's export uses fill="var(--fill-0, white)", which only resolves inside Figma's own
  // player — loaded as a plain <Image> it renders invisible (white-on-white). Patched to the
  // real accent blue and inlined so it doesn't depend on the temporary Figma asset URL either.
  leadingIcon:
    'data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgdmlld0JveD0iMCAwIDE2IDE2IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBpZD0iSWNvbi9HZW5lcmFsIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTcuOTY2MzIgMTEuNTg0MUw1Ljk4Mzc3IDEyLjM4MzhDNS42NzEzMiAxMi41MDg4IDUuMzcxOTcgMTIuNDc0MSA1LjA4NTcgMTIuMjc5N0M0Ljc5OTQzIDEyLjA4NTMgNC42NTYzIDExLjgxODcgNC42NTYzIDExLjQ4VjQuNTEwNDRDNC42NTYzIDQuMjM5NTIgNC43NDk4MyA0LjAxMDUyIDQuOTM2OSAzLjgyMzQ2QzUuMTIzOTcgMy42MzYzOSA1LjM1Mjk2IDMuNTQyODYgNS42MjM4OCAzLjU0Mjg2SDEwLjMwODhDMTAuNTc5NyAzLjU0Mjg2IDEwLjgwODcgMy42MzYzOSAxMC45OTU3IDMuODIzNDZDMTEuMTgyOCA0LjAxMDUyIDExLjI3NjMgNC4yMzk1MiAxMS4yNzYzIDQuNTEwNDRWMTEuNDhDMTEuMjc2MyAxMS44MTg3IDExLjEzMzIgMTIuMDg1MyAxMC44NDY5IDEyLjI3OTdDMTAuNTYwNyAxMi40NzQxIDEwLjI2MTMgMTIuNTA4OCA5Ljk0ODg4IDEyLjM4MzhMNy45NjYzMiAxMS41ODQxWiIgZmlsbD0iIzI2NTlGRiIvPgo8L2c+Cjwvc3ZnPgo=',
  commentIcon: 'https://www.figma.com/api/mcp/asset/26c44e66-89eb-4901-8889-6f63949994f4',
  likeIcon: 'https://www.figma.com/api/mcp/asset/d3a15912-8b3f-4c52-a830-0d1e6b310842',
  shareIcon: 'https://www.figma.com/api/mcp/asset/caeea03f-b41c-4a01-944f-93b0fa9828ca',
  bookmarkIcon: 'https://www.figma.com/api/mcp/asset/4af673bd-245e-40e5-9b4f-ff0791513681',
  newsIcon: 'https://www.figma.com/api/mcp/asset/dbe251a2-0bd7-447e-ad26-3dcf882f7b88',
  videoIcon: 'https://www.figma.com/api/mcp/asset/0b75c0e5-dd1b-4b19-8dd2-0fdd6c9d797d',
  profileAvatar: 'https://www.figma.com/api/mcp/asset/05d74413-c5f3-4371-9124-d34f11ae4df4',
  logo: 'https://www.figma.com/api/mcp/asset/d9482e80-5a6b-4b89-90d6-146c9d011f8c',
  searchIcon: 'https://www.figma.com/api/mcp/asset/67e2e2e3-7816-4689-a5eb-c862f3d70068',
};

// T1's horizontal swipe story. Each slide carries its own caption — the whole
// slide (photo/video + caption) moves together when swiping, like an Instagram
// Story rather than a multi-photo post with one shared caption.
export const storySlides = [
  {
    image: require('../../assets/images/story/artikel-1.jpg'),
    label: 'Schweiz',
    title: 'Doppelter Genickbruch: Max (19) überlebt Köpfler in den Pool',
    isCover: true,
  },
  {
    image: require('../../assets/images/story/artikel-5.jpg'),
    label: 'Darum gehts',
    title:
      'Max (19) springt auf Mallorca kopfvoran in einen Hotelpool und bricht sich dabei das Genick.',
  },
  {
    image: require('../../assets/images/story/artikel-2.jpg'),
    label: 'Darum gehts',
    title:
      'Bruch des 1. und 7. Halswirbels – zum Glück bleibt das Rückenmark unverletzt, keine Nerven- oder Rückenmarksschäden.',
  },
  {
    video: require('../../assets/videos/story/max-tiktok.mp4'),
    poster: require('../../assets/images/story/video-poster.jpg'),
    label: 'Darum gehts',
    title:
      'Sein TikTok-Video erreicht 3,7 Millionen Views – zahlreiche Nachrichten von anderen Betroffenen erreichen ihn.',
  },
  {
    isAd: true,
    adImage: require('../../assets/images/story/ad-personio.png'),
  },
  {
    image: require('../../assets/images/story/artikel-4.jpg'),
    poll: {
      question: 'Würdest du künftig genauer hinschauen, bevor du kopfvoran in einen Pool springst?',
      options: [
        { id: 'a', label: 'Ja, auf jeden Fall', votes: 1842 },
        { id: 'b', label: 'Ich springe sowieso nie kopfvoran', votes: 963 },
        { id: 'c', label: 'Nein, das ändert nichts', votes: 412 },
        { id: 'd', label: 'Bin mir nicht sicher', votes: 205 },
      ],
    },
  },
  {
    image: require('../../assets/images/story/artikel-3.jpg'),
    opinion: {
      title: 'Deine Meinung zählt',
      statements: [
        { id: 'a', label: 'Das Thema bewegt mich.' },
        { id: 'b', label: 'Ich fühle mich gut informiert.' },
        { id: 'c', label: 'Der Artikel ist fair und ausgewogen.' },
      ],
    },
  },
];

export const playButtonIcon = require('../../assets/images/story/play-button.png');

const baseArticles = [
  {
    id: '1',
    category: 'EURE MEINUNG',
    title: '«Mein Garten, meine Pflanzen: Was wollen die denn noch verbieten?»',
    image: images.teaser1,
    badge: 'COMMUNITY',
    comments: 280,
    likes: '1.2K',
    shares: 100,
  },
  {
    id: '2',
    category: 'SOCIAL-MEDIA-STRESS',
    title: 'Junge Frauen profitieren frappant von einer Woche Tiktok-Abstinenz',
    image: images.teaser2,
    comments: 280,
    likes: 568,
    shares: 100,
  },
  {
    id: '3',
    category: '25 characters for header',
    title: 'Israel plötzlich Favorit – gehts beim ESC nur noch um Politik?',
    image: images.teaser3,
    comments: '123k',
    likes: 568,
    shares: 100,
  },
  {
    id: '4',
    category: '25 characters for header',
    title: 'TV-Sender blendet Statement während Israels ESC-Auftritt ein',
    image: images.teaser3,
    comments: 280,
    likes: 568,
    shares: 100,
  },
  {
    id: '5',
    category: '25 characters for header',
    title: 'Komitees buttern über 10 Millionen in Kampf um Prämien und Strom',
    image: images.teaser5,
    comments: 280,
    likes: 568,
    shares: 100,
  },
];

// Repeated so the feed has enough length to actually scroll through in the prototype.
export const mockArticles = [1, 2, 3].flatMap((rep) =>
  baseArticles.map((article) => ({ ...article, id: `${article.id}-${rep}` }))
);
