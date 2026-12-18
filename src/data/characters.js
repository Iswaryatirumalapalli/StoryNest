// Character System for StoryNest
// Each character has unique traits, lore, and visual styling

export const characters = [
  {
    id: "fox",
    name: "Barnaby",
    species: "Clever Fox",
    emoji: "🦊",
    badge: "Master Riddle-Solver",
    description: "Always curious and carries a pocket compass made of polished acorn wood.",
    favoriteTreat: "Wild Berry Tarts",
    homeWorld: "Enchanted Forest",
    primaryColor: "#E07A5F",
    accentColor: "#F4F0D9",
    dialogue: "Every fallen leaf has a secret message if you listen closely enough!",
    personality: "Curious & Playful",
    storyId: 1
  },
  {
    id: "bunny",
    name: "Pip",
    species: "Moon Hopper Bunny",
    emoji: "🐰",
    badge: "Dream Weaver",
    description: "Soft as dandelion fluff and leaves glowing paw prints wherever bedtime stories are told.",
    favoriteTreat: "Starlight Dewdrops",
    homeWorld: "Moonlight Dreams",
    primaryColor: "#159BB5",
    accentColor: "#BFEA8B",
    dialogue: "When the stars turn on their nightlights, it's time to snuggle deep under the covers.",
    personality: "Gentle & Sleepy",
    storyId: 2
  },
  {
    id: "bear",
    name: "Bobo",
    species: "Gentle Honey Bear",
    emoji: "🐻",
    badge: "Warm Hug Champion",
    description: "Loves knitting warm scarves for chilly forest sparrows and sharing clover blossom honey.",
    favoriteTreat: "Warm Honeycomb Bread",
    homeWorld: "Enchanted Forest",
    primaryColor: "#6E9F54",
    accentColor: "#F4F0D9",
    dialogue: "You don't need giant roaring paws to be brave — just a warm and caring heart.",
    personality: "Kind & Caring",
    storyId: 3
  },
  {
    id: "dragon",
    name: "Ignis",
    species: "Little Firefly Dragon",
    emoji: "🐉",
    badge: "Sky Acrobat",
    description: "Slightly smaller than a tea kettle, breathes sparks that turn into shimmering fireworks.",
    favoriteTreat: "Crispy Roasted Marshmallows",
    homeWorld: "Fantasy Realm",
    primaryColor: "#159BB5",
    accentColor: "#FFD166",
    dialogue: "Whoosh! My wings may be tiny, but my dreams can touch the clouds!",
    personality: "Energetic & Bold",
    storyId: 4
  },
  {
    id: "owl",
    name: "Professor Hoot",
    species: "Astronomer Owl",
    emoji: "🦉",
    badge: "Keeper of Ancient Tales",
    description: "Wears polished brass spectacles and knows the name of every constellation in the galaxy.",
    favoriteTreat: "Golden Pecan Crisp",
    homeWorld: "Space Adventure",
    primaryColor: "#153B4A",
    accentColor: "#A9DCE5",
    dialogue: "Hoot-hoot! A curious mind is the greatest telescope ever invented.",
    personality: "Wise & Inquisitive",
    storyId: 5
  },
  {
    id: "unicorn",
    name: "Celeste",
    species: "Starlight Unicorn",
    emoji: "🦄",
    badge: "Rainbow Painter",
    description: "Her silver mane catches the moonlight and turns misty puddles into shimmering rainbow bridges.",
    favoriteTreat: "Sugar-frosted Cloudberries",
    homeWorld: "Moonlight Dreams",
    primaryColor: "#A9DCE5",
    accentColor: "#BFEA8B",
    dialogue: "Magic isn't far away — it lives inside every smile and kind word you give.",
    personality: "Hopeful & Dreamy",
    storyId: 6
  },
  {
    id: "cat",
    name: "Milo",
    species: "Whiskered Mariner Cat",
    emoji: "🐱",
    badge: "Deep Sea Navigator",
    description: "Wears a miniature captain's cap and has conquered his fear of water to explore coral caves.",
    favoriteTreat: "Crisp Kelp Crackers",
    homeWorld: "Under the Sea",
    primaryColor: "#159BB5",
    accentColor: "#F4F0D9",
    dialogue: "Purr! You don't need fish gills to find treasure — just a snorkel and good friends!",
    personality: "Adventurous & Cheeky",
    storyId: 7
  },
  {
    id: "fairy",
    name: "Flora",
    species: "Tiny Meadow Fairy",
    emoji: "🧚",
    badge: "Blossom Whisperer",
    description: "Sleeps in a bellflower petal and wakes the sleepy buttercups with golden pollen dust.",
    favoriteTreat: "Honeysuckle Nectar",
    homeWorld: "Enchanted Forest",
    primaryColor: "#6E9F54",
    accentColor: "#BFEA8B",
    dialogue: "Even the tiniest creature can plant a seed that grows into a magnificent forest.",
    personality: "Gentle & Joyful",
    storyId: 8
  }
];

export const getCharacterById = (id) => characters.find((c) => c.id === id) || characters[0];
export const getCharacterByName = (name) => characters.find((c) => c.name.toLowerCase() === name.toLowerCase()) || characters[0];
