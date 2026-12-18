// Mood and Feeling Picker Data for StoryNest
// Connects children's emotions with comforting, exciting, or soothing stories

export const feelings = [
  {
    id: "happy",
    label: "Happy",
    emoji: "😊",
    color: "#6E9F54",
    lightColor: "#BFEA8B",
    quote: "Ready for sunny adventures and bright laughter!",
    tagline: "High-spirited tales bursting with celebration and discovery",
    recommendedStories: [1, 4, 7]
  },
  {
    id: "sleepy",
    label: "Sleepy",
    emoji: "🌙",
    color: "#153B4A",
    lightColor: "#A9DCE5",
    quote: "Time to wrap yourself like a cozy burrito in soft blankets.",
    tagline: "Whisper-soft bedtime lullabies that guide little eyes toward dreams",
    recommendedStories: [2, 6, 8]
  },
  {
    id: "curious",
    label: "Curious",
    emoji: "🧭",
    color: "#159BB5",
    lightColor: "#A9DCE5",
    quote: "Pockets full of questions about the wondrous universe!",
    tagline: "Mystery riddles, hidden maps, and sparkling science adventures",
    recommendedStories: [1, 5, 7]
  },
  {
    id: "funny",
    label: "Funny",
    emoji: "😂",
    color: "#FFD166",
    lightColor: "#F4F0D9",
    quote: "Giggly belly-laughs waiting to burst out loud!",
    tagline: "Goofy mishaps, silly rhymes, and cheerful animal tricks",
    recommendedStories: [3, 4, 7]
  },
  {
    id: "kind",
    label: "Kind",
    emoji: "💖",
    color: "#E07A5F",
    lightColor: "#F4F0D9",
    quote: "A big warm heart ready to share hugs and gentle friendship.",
    tagline: "Heartwarming stories about helping hands, forgiveness, and love",
    recommendedStories: [2, 3, 8]
  }
];

export const getFeelingById = (id) => feelings.find((f) => f.id === id) || feelings[0];
