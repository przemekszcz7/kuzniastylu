export interface GalleryItem {
  id: number;
  url: string;
  title: string;
  category: "gold" | "silver" | "details";
}

export interface Benefit {
  title: string;
  description: string;
  iconName: "hammer" | "sparkles" | "gem" | "award" | "crown" | "truck";
}

export interface Testimonial {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface OfferCard {
  title: string;
  description: string;
  badge?: string;
  features: string[];
}

export const COMPANY_INFO = {
  name: "Klubowa Kuźnia Stylu",
  location: "Wrocław",
  email: "klubowakuzniastylu@gmail.com",
  facebookUrl: "https://www.facebook.com/profile.php?id=61583849211928",
  logoUrl: "https://i.ibb.co/DHnWhhFB/579861629-24737056049327450-4653651268491247805-n.jpg",
  slogan: "Biżuteria tworzona z pasją. Symbol dumy, przynależności i charakteru."
};

export const HERO_CONTENT = {
  title: "Symbol przynależności. Siły. Stylu.",
  subtitle: "Tworzymy wyjątkowe złote i srebrne łańcuszki klubowe wykonywane na indywidualne zamówienie.",
  additional: "Dla tych, którzy grają z pasją — i żyją z dumą. ⚡",
  bgImage: "https://i.ibb.co/5XF2GPXq/733233148-1011792367994643-728163763497211482-n.jpg"
};

export const ABOUT_CONTENT = {
  title: "O marce",
  paragraphs: [
    "Klubowa Kuźnia Stylu powstała z pasji do tworzenia wyjątkowej biżuterii, która staje się symbolem przynależności, charakteru i dumy z reprezentowanych barw.",
    "Każdy łańcuszek wykonywany jest na indywidualne zamówienie z dbałością o najmniejsze detale. Tworzymy modele w kolorze złotym i srebrnym, dzięki czemu każdy projekt jest wyjątkowy i dopasowany do oczekiwań klienta.",
    "To nie jest zwykła biżuteria.",
    "To symbol wspólnoty, pasji i stylu."
  ]
};

export const OFFER_CARDS: OfferCard[] = [
  {
    title: "Łańcuszki klubowe złote",
    description: "Królewski blask i wieczna trwałość. Złote łańcuszki o grubym, wyrazistym splocie, idealnie podkreślające przynależność do elity.",
    badge: "Bestseller",
    features: [
      "Wysokiej próby złote wykończenie",
      "Indywidualne doradztwo splotu",
      "Pancerne zapięcie klubowe",
      "Wieczna odporność na czynniki zewnętrzne"
    ]
  },
  {
    title: "Łańcuszki klubowe srebrne",
    description: "Surowa elegancja i nowoczesny charakter. Srebro najwyższej próby z opcją patynowania dla uzyskania głębi i kontrastu.",
    badge: "Premium",
    features: [
      "Srebro próby 925",
      "Precyzyjne polerowanie ręczne",
      "Subtelne i wyraziste sploty",
      "Ochronna powłoka antytarniszowa"
    ]
  },
  {
    title: "Projekty na zamówienie",
    description: "Przekuj swoją wizję w rzeczywistość. Tworzymy unikalne wzory od podstaw - od szkicu po gotowy, zapierający dech w piersiach produkt.",
    badge: "Custom",
    features: [
      "Kompletne modelowanie 3D",
      "Konsultacja graficzna projektu",
      "Integracja herbów i logotypów",
      "Ekskluzywne grawerowanie"
    ]
  },
  {
    title: "Indywidualne realizacje",
    description: "Dedykowana ścieżka dla klubów sportowych, grup kibicowskich i organizacji. Limitowane serie z unikalnymi oznaczeniami.",
    features: [
      "Atrakcyjne warunki dla grup",
      "Gwarancja unikalności wzoru",
      "Znakowanie laserowe",
      "Certyfikaty autentyczności serii"
    ]
  },
  {
    title: "Personalizacja",
    description: "Każdy element może opowiadać Twoją własną historię. Dodaj datę, pseudonim, motto lub inicjały na elemencie zapięcia.",
    features: [
      "Dowolny tekst lub symbol",
      "Wybór czcionki graweru",
      "Możliwość osadzenia kamieni",
      "Dopasowanie długości co do mm"
    ]
  },
  {
    title: "Wysoka jakość wykonania",
    description: "Rzemiosło bez kompromisów. Każdy produkt przechodzi wieloetapową kontrolę jakości przed opuszczeniem naszej Wrocławskiej kuźni.",
    badge: "Gwarancja",
    features: [
      "Ręczna obróbka ogniowa",
      "Idealna geometria splotów",
      "Sprawdzona próba kruszcu",
      "Luksusowe etui w zestawie"
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    url: "https://i.ibb.co/5XF2GPXq/733233148-1011792367994643-728163763497211482-n.jpg",
    title: "Złoty łańcuch klubowy o grubym splocie",
    category: "gold"
  },
  {
    id: 2,
    url: "https://i.ibb.co/GvpWXXqV/732748353-1963085627727180-1512982943683692439-n.jpg",
    title: "Srebrny łańcuszek z masywnym medalionem",
    category: "silver"
  },
  {
    id: 3,
    url: "https://i.ibb.co/LXKKMnTf/734387650-897139826768090-4001138247820566667-n.jpg",
    title: "Złoty medalion herbowy - detal rzemiosła",
    category: "details"
  },
  {
    id: 4,
    url: "https://i.ibb.co/DgtmRHxY/731390758-2088698885360228-4596843265342877061-n.jpg",
    title: "Srebrna zawieszka klubowa o wysokim połysku",
    category: "silver"
  },
  {
    id: 5,
    url: "https://i.ibb.co/LDmbgBqp/727466368-1720028545696501-1956567416722980854-n.jpg",
    title: "Precyzyjnie grawerowany detal zapięcia",
    category: "details"
  },
  {
    id: 6,
    url: "https://i.ibb.co/bMnYQwqm/726997024-1450553633785289-3025976690656058341-n.jpg",
    title: "Zestaw reprezentacyjny - łańcuch i sygnet",
    category: "gold"
  },
  {
    id: 7,
    url: "https://i.ibb.co/jvjrVSs9/730510989-1337117491896163-379217520288151871-n.jpg",
    title: "Kolekcja klubowych zawieszek i łańcuszków",
    category: "details"
  },
  {
    id: 8,
    url: "https://i.ibb.co/TBj47TMK/728772541-1418092837015920-3863875001339939396-n.jpg",
    title: "Masywne złote ogniwa z polerowanym wykończeniem",
    category: "gold"
  },
  {
    id: 9,
    url: "https://i.ibb.co/Y4m5pjdv/729540249-1662109684841940-9050707549230171085-n.jpg",
    title: "Kontrastowa srebrna biżuteria z czernieniem",
    category: "silver"
  },
  {
    id: 10,
    url: "https://i.ibb.co/cKwdp9wd/720041034-122140246179128307-1998584275327665343-n.jpg",
    title: "Złoty herb klubowy z diamentowym szlifem",
    category: "gold"
  },
  {
    id: 11,
    url: "https://i.ibb.co/F4NP6B5X/719204263-122140246203128307-3156052146396387523-n.jpg",
    title: "Medalion o matowym, satynowym wykończeniu",
    category: "details"
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: "Ręczne wykonanie",
    description: "Każde ogniwo i zapięcie jest ręcznie formowane, lutowane i polerowane przez doświadczonych złotników w naszej Wrocławskiej pracowni.",
    iconName: "hammer"
  },
  {
    title: "Indywidualne zamówienia",
    description: "Nie produkujemy masowo. Każdy projekt to odrębna opowieść, dostosowana do Twojego wzrostu, budowy ciała oraz wizji artystycznej.",
    iconName: "sparkles"
  },
  {
    title: "Wysoka jakość materiałów",
    description: "Korzystamy wyłącznie z certyfikowanych metali szlachetnych najwyższej próby - czystego złota oraz srebra 925 wolnego od domieszek niklu.",
    iconName: "gem"
  },
  {
    title: "Staranne wykończenie",
    description: "Dzięki wieloetapowemu polerowaniu na lustrzany błysk oraz precyzyjnemu satynowaniu, nasze łańcuszki prezentują się nieskazitelnie w każdym świetle.",
    iconName: "award"
  },
  {
    title: "Wyjątkowy design",
    description: "Łączymy streetwearowy sznyt z klasycznym luksusem. Nasza biżuteria przyciąga wzrok i stanowi mocną deklarację tożsamości.",
    iconName: "crown"
  },
  {
    title: "Szybka realizacja",
    description: "Szanujemy Twój czas. Po zatwierdzeniu projektu przystępujemy od razu do kucia biżuterii, dbając o ekspresową, bezpieczną ubezpieczoną wysyłkę.",
    iconName: "truck"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    author: "Tomasz z Wrocławia",
    rating: 5,
    text: "Zamówienie zrealizowane elegancko, bez żadnych zastrzeżeń, paczka nadana wczoraj, a dzisiaj dotarła do mnie! Jestem zadowolony i w stu procentach można śmiało polecać i korzystać z usług Kuźni! Dobra robota 💪",
    date: "12.06.2026",
    verified: true
  },
  {
    id: 2,
    author: "Kamil S.",
    rating: 5,
    text: "Polecam, super wykonanie, szybka obsługa i dostawa. Efekt jeszcze lepszy niż na zdjęciach.",
    date: "28.05.2026",
    verified: true
  },
  {
    id: 3,
    author: "Mateusz R.",
    rating: 5,
    text: "Polecam z całego serca. Szybko, sprawnie i profesjonalnie. Zawieszka wykonana perfekcyjnie, kontakt ze sprzedawcą idealny.",
    date: "14.04.2026",
    verified: true
  }
];

export const HOW_TO_ORDER_STEPS = [
  {
    step: "01",
    title: "Inicjacja i Kontakt",
    description: "Napisz do nas bezpośrednio przez Facebook lub wyślij wiadomość e-mail. Podziel się swoim pomysłem lub barwami klubu."
  },
  {
    step: "02",
    title: "Projekt i Wycena",
    description: "Ustalamy szczegóły: wybieramy kruszec (złoto/srebro), grubość i długość łańcuszka oraz detale personalizowanego graweru. Otrzymujesz wycenę."
  },
  {
    step: "03",
    title: "Kuźnia Rzemiosła",
    description: "Nasi złotnicy przystępują do ręcznego wykonania Twojego dzieła. Dbamy o idealną geometrię każdego ogniwa i gładkość zapięć."
  },
  {
    step: "04",
    title: "Bezpieczna Dostawa",
    description: "Gotową biżuterię pakujemy w eleganckie pudełko premium i wysyłamy ubezpieczonym kurierem wprost pod Twoje drzwi."
  }
];
