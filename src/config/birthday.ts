export interface RestaurantOption {
  id: string;
  name: string;
  neighborhood: string;
  cuisine: string;
  priceTier: "$$" | "$$$" | "$$$$";
  vibe: string;
  highlight: string;
  accentColor: string;
}

export interface GiftOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  emoji: string;
  image: string;
}

export interface CollagePhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  aspect: "portrait" | "landscape" | "square";
  rotation: string;
}

/**
 * PERSONALIZE THIS FILE FOR THE BIRTHDAY PERSON!
 * Replace the name, message, photos (drop images into /public/images/),
 * gift choices, and restaurants to make the page 100% theirs.
 */
export const BIRTHDAY_CONFIG = {
  personName: "Ximena",
  fullName: "Ximena",
  ageOrMilestone: "Otro año más de vida y cada vez te pones mas bonita. Te amo mucho.",
  birthdayDate: "Mexico City Edition",
  heroHeadline: "HBDay Amor!",
  heroSubheadline:
    "Ya casi se acerca tu cumple hermosa. Amor este año me vas a ayudar, escoje donde comeremos y te celebraremos, escoje tu regalo, y dime en donde y que quieres que hagamos en la tarde. — Yo me voy a encargar de hacerte feliz.",
  senderName: "With all my love",
  heroPhoto: {
    src: "/images/Ximena12.jpg",
    alt: "Birthday portrait of Ximena",
    caption: "The guest of honor",
  },
  // 3 Gift Choices (required: 3 choices)
  gifts: [
    {
      id: "gift-iphone",
      title: "iPhone 18 Pro",
      subtitle: "The ultimate smartphone experience",
      description:
        "Upgrade to the latest iPhone with cutting-edge technology and a stunning design.",
      tag: "Technology",
      emoji: "📱",
      image: "/images/Iphone18Pro.jpg",
    },
    {
      id: "gift-keepsake",
      title: "MacBook Air de 13 pulgadas or MacBook Neo 13 pulgadas",
      subtitle: "A timeless personal keepsake",
      description:
        "A sleek and lightweight laptop that combines performance and style, perfect for work, creativity, and staying connected.",
      tag: "Timeless",
      emoji: "✨",
      image: "/images/macbookair.jpeg",
    },
    {
      id: "gift-getaway",
      title: "Viaje a donde tu quieras.",
      subtitle: "Europa, Japon, etc. (Solo dime a donde quieres ir y yo me encargo de todo)",
      description:
        "",
      tag: "Adventure",
      emoji: "🌿",
      image: "/images/gift-3.svg",
    },
  ] as GiftOption[],

  // Mexico City Dining Choices
  restaurants: [
    {
      id: "contramar",
      name: "Contramar",
      neighborhood: "Roma Norte",
      cuisine: "Iconic Seafood",
      priceTier: "$$$",
      vibe: "Lively, sunlit & classic CDMX",
      highlight: "Tuna tostadas & red-and-green pescado a la talla",
      accentColor: "#2B6CB0",
    },
    {
      id: "rosetta",
      name: "Restaurante Rosetta",
      neighborhood: "Roma Norte",
      cuisine: "Mexican-Italian",
      priceTier: "$$$$",
      vibe: "Romantic mansion full of greenery",
      highlight: "Handmade pastas, tamal de elote & warm ambiance",
      accentColor: "#9B4D3A",
    },
    {
      id: "lardo",
      name: "Lardo",
      neighborhood: "Condesa",
      cuisine: "Mediterranean-Mexican",
      priceTier: "$$$",
      vibe: "Warm, airy corner bistro",
      highlight: "Wood-fired small plates, natural wine & pastries",
      accentColor: "#B7791F",
    },
    {
      id: "maximo",
      name: "Máximo",
      neighborhood: "Roma Norte",
      cuisine: "Contemporary Farm-to-Table",
      priceTier: "$$$$",
      vibe: "Refined, intimate & unforgettable",
      highlight: "Seasonal tasting plates with local Xochimilco produce",
      accentColor: "#4A6B5D",
    },
    {
      id: "azul-historico",
      name: "Azul Histórico",
      neighborhood: "Centro Histórico",
      cuisine: "Traditional Mexican",
      priceTier: "$$$",
      vibe: "Magical candlelit colonial courtyard",
      highlight: "Mole negro, cochinita pibil & mezcal cocktails",
      accentColor: "#2C5282",
    },
    {
      id: "huset",
      name: "Huset",
      neighborhood: "Roma Norte",
      cuisine: "Wood-Fired Kitchen",
      priceTier: "$$$",
      vibe: "Fairy-lit garden patio",
      highlight: "Outdoor string lights, roasted dishes & craft drinks",
      accentColor: "#744210",
    },
    {
      id: "entremar",
      name: "Entremar",
      neighborhood: "Polanco",
      cuisine: "Coastal Seafood",
      priceTier: "$$$",
      vibe: "Chic, breezy & relaxed",
      highlight: "Sister restaurant to Contramar with fresh aguachiles",
      accentColor: "#285E61",
    },
    {
      id: "corazon-de-maguey",
      name: "Los Danzantes",
      neighborhood: "Coyoacán",
      cuisine: "Oaxacan & Contemporary Mexican",
      priceTier: "$$$",
      vibe: "Bohemian plaza terrace",
      highlight: "Tlayudas, artisanal mezcal & Coyoacán charm",
      accentColor: "#9C4221",
    },
  ] as RestaurantOption[],

  // Quick-pick inspiration for the afternoon activity
  afternoonIdeas: [
    "Walk through Parque México & grab churros at El Moro",
    "Explore Coyoacán & visit Museo Frida Kahlo",
    "Specialty coffee & bookstore hop in Roma Norte",
    "Sunset cocktails on a rooftop terrace",
    "Stroll Chapultepec Castle & botanical gardens",
    "Slow afternoon movie, wine & dessert at home",
  ],

  // Photo Collage Gallery (drop real photos in /public/images/ and update src)
  collagePhotos: [
    {
      id: "mem-1",
      src: "/images/Ximena9.jpg",
      alt: "Golden hour walk",
      caption: "HBD mami! Perdonanos por hacerte tantas travesuras, te queremos mucho.",
      date: "Spring",
      aspect: "portrait",
      rotation: "-rotate-2",
    },
    {
      id: "mem-2",
      src: "/images/Ximena6.jpeg",
      alt: "Coffee morning",
      caption: "Antes de se que alaterara el orden xD, pero sabes que te aman mucho.",
      date: "Summer",
      aspect: "landscape",
      rotation: "rotate-1",
    },
    {
      id: "mem-3",
      src: "/images/XimenaLanding.jpeg",
      alt: "Weekend trip",
      caption: "No te cansas de ser tan bonita? Te amo mucho!",
      date: "Autumn",
      aspect: "square",
      rotation: "-rotate-1",
    },
    {
      id: "mem-4",
      src: "/images/Ximena1.jpeg",
      alt: "Celebration dinner",
      caption: "Que bonita! <3",
      date: "Winter",
      aspect: "portrait",
      rotation: "rotate-2",
    },
    {
      id: "mem-5",
      src: "/images/XimenaMano.jpg",
      alt: "City sunset",
      caption: "La mejor decision que he tomado en mi vida! Casi muero en el intento pero lo logre, te amo mucho!",
      date: "Always",
      aspect: "landscape",
      rotation: "-rotate-1",
    },
    {
      id: "mem-6",
      src: "/images/Ximena4.jpg",
      alt: "Birthday joy",
      caption: "Viajando contigo a donde sea, prometo que vamos a viajar mas!",
      date: "Today",
      aspect: "square",
      rotation: "rotate-1",
    },
    {
      id: "mem-7",
      src: "/images/XimArt.jpg",
      alt: "Afternoon stroll",
      caption: "Asi de feliz y bonita te quiero ver siempre.",
      date: "Spring",
      aspect: "portrait",
      rotation: "-rotate-2",
    },
    {
      id: "mem-8",
      src: "/images/Ximena3.jpg",
      alt: "Road trip",
      caption: "Mira nadamas esa carita de ninito dios, me encantas!",
      date: "Summer",
      aspect: "landscape",
      rotation: "rotate-1",
    },
    {
      id: "mem-9",
      src: "/images/Ximena5.jpg",
      alt: "Special celebration",
      caption: "Que rico elote xD",
      date: "Always",
      aspect: "square",
      rotation: "-rotate-1",
    },
  ] as CollagePhoto[],
};
