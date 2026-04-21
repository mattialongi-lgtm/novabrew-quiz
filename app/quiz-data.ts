export type PersonalityKey =
  | "Bold Explorer"
  | "Smooth Operator"
  | "Cozy Classic"
  | "Wild Card";

export type AnswerOption = {
  text: string;
  personality: PersonalityKey;
  emoji: string;
};

export type Question = {
  prompt: string;
  options: AnswerOption[];
};

export type PersonalityProfile = {
  emoji: string;
  title: PersonalityKey;
  description: string;
  coffee: string[];
  coffeeDescription: string;
  aura: string;
};

export const personalities: Record<PersonalityKey, PersonalityProfile> = {
  "Bold Explorer": {
    emoji: "⚡",
    title: "Bold Explorer",
    description:
      "You are energized by momentum, sharp choices, and experiences that make an impression. You want your coffee to show up with confidence and keep up with your pace.",
    coffee: ["Double Down", "Midnight Summit"],
    coffeeDescription:
      "A bold duo of espresso-forward intensity and smoky dark-roast depth for mornings that need real presence.",
    aura: "Big energy. Clear point of view. Zero bland moments.",
  },
  "Smooth Operator": {
    emoji: "✨",
    title: "Smooth Operator",
    description:
      "You love balance, polish, and the kind of quality that feels effortless. You gravitate toward choices that are dependable, refined, and quietly impressive.",
    coffee: ["Sunrise Blend"],
    coffeeDescription:
      "A medium roast with caramel-and-chocolate warmth that feels like the perfect everyday favorite.",
    aura: "Balanced, polished, and easy to trust.",
  },
  "Cozy Classic": {
    emoji: "📚",
    title: "Cozy Classic",
    description:
      "You are drawn to comfort, ritual, and soft moments that make the day feel a little gentler. Your ideal coffee feels familiar, warm, and emotionally on-brand.",
    coffee: ["Sunday Paper", "Campfire Stories"],
    coffeeDescription:
      "Comfort-first blends with hazelnut, vanilla, and dessert-inspired notes that feel like a slow Sunday morning.",
    aura: "Warm lighting, soft textures, and comfort in a cup.",
  },
  "Wild Card": {
    emoji: "🌈",
    title: "Wild Card",
    description:
      "You are powered by curiosity, novelty, and the thrill of discovering something before everyone else. You want coffee with personality, surprise, and a story.",
    coffee: ["Off the Map", "Wildflower"],
    coffeeDescription:
      "Experimental and floral picks for subscribers who want bright, unusual flavors and conversation-starting cups.",
    aura: "Unexpected, playful, and impossible to pin down.",
  },
};

export const questions: Question[] = [
  {
    prompt: "Your ideal Saturday morning looks like:",
    options: [
      {
        text: "An espresso and a full day of plans ahead.",
        personality: "Bold Explorer",
        emoji: "🚀",
      },
      {
        text: "Brunch at your go-to spot with your favorite people.",
        personality: "Smooth Operator",
        emoji: "🥐",
      },
      {
        text: "A blanket, a book, and no pressure to be anywhere.",
        personality: "Cozy Classic",
        emoji: "🛋️",
      },
      {
        text: "A spontaneous detour to somewhere you have never been.",
        personality: "Wild Card",
        emoji: "🗺️",
      },
    ],
  },
  {
    prompt: "Pick the vibe that feels most like home:",
    options: [
      {
        text: "Lively, high-energy, and a little intense.",
        personality: "Bold Explorer",
        emoji: "🔥",
      },
      {
        text: "Clean, calm, and effortlessly put together.",
        personality: "Smooth Operator",
        emoji: "🪞",
      },
      {
        text: "Warm lighting, soft textures, and comfort everywhere.",
        personality: "Cozy Classic",
        emoji: "🕯️",
      },
      {
        text: "Colorful, surprising, and full of personality.",
        personality: "Wild Card",
        emoji: "🎨",
      },
    ],
  },
  {
    prompt: "If your friends had to describe your taste, they would say:",
    options: [
      {
        text: "Bold and opinionated in a way that usually works.",
        personality: "Bold Explorer",
        emoji: "🎯",
      },
      {
        text: "Consistently good, polished, and hard not to like.",
        personality: "Smooth Operator",
        emoji: "💫",
      },
      {
        text: "Thoughtful, comforting, and a little nostalgic.",
        personality: "Cozy Classic",
        emoji: "🧣",
      },
      {
        text: "Unexpected, playful, and impossible to predict.",
        personality: "Wild Card",
        emoji: "🎈",
      },
    ],
  },
  {
    prompt: "Choose a mini escape:",
    options: [
      {
        text: "A buzzing city weekend with a packed itinerary.",
        personality: "Bold Explorer",
        emoji: "🏙️",
      },
      {
        text: "A boutique hotel with great service and zero stress.",
        personality: "Smooth Operator",
        emoji: "🛎️",
      },
      {
        text: "A cabin with snacks, sweaters, and a view.",
        personality: "Cozy Classic",
        emoji: "🏡",
      },
      {
        text: "A last-minute flight somewhere your group chat did not see coming.",
        personality: "Wild Card",
        emoji: "✈️",
      },
    ],
  },
  {
    prompt: "Which playlist are you pressing play on first?",
    options: [
      {
        text: "High-tempo tracks that make you walk faster.",
        personality: "Bold Explorer",
        emoji: "🎧",
      },
      {
        text: "Smooth favorites that work for literally any mood.",
        personality: "Smooth Operator",
        emoji: "🎶",
      },
      {
        text: "Acoustic songs that make everything feel softer.",
        personality: "Cozy Classic",
        emoji: "🍂",
      },
      {
        text: "A weirdly good mix you found five minutes ago.",
        personality: "Wild Card",
        emoji: "🪩",
      },
    ],
  },
  {
    prompt: "Pick a little daily luxury:",
    options: [
      {
        text: "The first strong sip that wakes up your whole brain.",
        personality: "Bold Explorer",
        emoji: "☕",
      },
      {
        text: "A routine that always delivers exactly what you wanted.",
        personality: "Smooth Operator",
        emoji: "✅",
      },
      {
        text: "A slow morning that stretches longer than planned.",
        personality: "Cozy Classic",
        emoji: "🌤️",
      },
      {
        text: "Discovering something new before everyone else does.",
        personality: "Wild Card",
        emoji: "🌟",
      },
    ],
  },
];
