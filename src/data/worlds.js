// Story Worlds for "Choose Your Adventure"
// Each world has a unique visual environment and sensory ambiance

export const worlds = [
  {
    id: "enchanted-forest",
    name: "Enchanted Forest",
    tagline: "Where ancient whispering trees tell ancient riddles",
    emoji: "🌳",
    iconName: "Trees",
    character: "Barnaby the Fox",
    characterId: "fox",
    primaryColor: "#6E9F54",
    secondaryColor: "#BFEA8B",
    skyColor: "#153B4A",
    ambiance: "floating fireflies & dancing clover leaves",
    particleType: "firefly",
    description: "Wander beneath luminous canopy trees, stumble across hidden fairy rings, and hear mossy stones humming gentle morning songs.",
    storyCount: 6,
    badge: "Nature Magic",
    soundAmbient: "Rustling leaves & owl hums"
  },
  {
    id: "moonlight-dreams",
    name: "Moonlight Dreams",
    tagline: "Soft cozy bedtime skies draped in silver starlight",
    emoji: "🌙",
    iconName: "Moon",
    character: "Pip the Bunny",
    characterId: "bunny",
    primaryColor: "#153B4A",
    secondaryColor: "#A9DCE5",
    skyColor: "#0D2530",
    ambiance: "twinkling stars & drifting silver mist",
    particleType: "star",
    description: "Drift into the quietest corner of the galaxy where the clouds are made of soft cotton blankets and the moon sings a lullaby.",
    storyCount: 5,
    badge: "Calming Bedtime",
    soundAmbient: "Gentle night breeze & chimes"
  },
  {
    id: "under-the-sea",
    name: "Under the Sea",
    tagline: "Glittering turquoise tide pools and sunken coral castles",
    emoji: "🌊",
    iconName: "Waves",
    character: "Milo the Cat",
    characterId: "cat",
    primaryColor: "#159BB5",
    secondaryColor: "#A9DCE5",
    skyColor: "#153B4A",
    ambiance: "floating iridescent bubbles & glowing corals",
    particleType: "bubble",
    description: "Dive below calm turquoise ripples where friendly sea turtles wear sea-glass jewelry and playful dolphins teach you secret whale tunes.",
    storyCount: 4,
    badge: "Ocean Wonders",
    soundAmbient: "Soft bubbling ocean waves"
  },
  {
    id: "space-adventure",
    name: "Space Adventure",
    tagline: "Zooming past sparkling nebulae and donut-shaped asteroid rings",
    emoji: "🚀",
    iconName: "Rocket",
    character: "Professor Hoot",
    characterId: "owl",
    primaryColor: "#159BB5",
    secondaryColor: "#FFD166",
    skyColor: "#153B4A",
    ambiance: "slowly drifting shooting stars & neon nebula dust",
    particleType: "comet",
    description: "Fasten your imaginary safety belt! Hop from floating stardust trampolines to visit planets covered entirely in warm butterscotch cream.",
    storyCount: 5,
    badge: "Cosmic Curiosity",
    soundAmbient: "Cosmic sparkle hums"
  }
];

export const getWorldById = (id) => worlds.find((w) => w.id === id) || worlds[0];
