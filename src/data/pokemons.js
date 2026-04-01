export const pokemons = [
  { id: 1,   name: "Bulbasaur",  type: "Grass",    hp: 45,  attack: 49  },
  { id: 4,   name: "Charmander", type: "Fire",     hp: 39,  attack: 52  },
  { id: 7,   name: "Squirtle",   type: "Water",    hp: 44,  attack: 48  },
  { id: 25,  name: "Pikachu",    type: "Electric", hp: 35,  attack: 55  },
  { id: 6,   name: "Charizard",  type: "Fire",     hp: 78,  attack: 84  },
  { id: 9,   name: "Blastoise",  type: "Water",    hp: 79,  attack: 83  },
  { id: 3,   name: "Venusaur",   type: "Grass",    hp: 80,  attack: 82  },
  { id: 150, name: "Mewtwo",     type: "Psychic",  hp: 106, attack: 110 },
  { id: 39,  name: "Jigglypuff", type: "Normal",   hp: 115, attack: 45  },
  { id: 143, name: "Snorlax",    type: "Normal",   hp: 160, attack: 110 },
  { id: 94,  name: "Gengar",     type: "Ghost",    hp: 60,  attack: 65  },
  { id: 131, name: "Lapras",     type: "Water",    hp: 130, attack: 85  },
  { id: 133, name: "Eevee",      type: "Normal",   hp: 55,  attack: 55  },
  { id: 149, name: "Dragonite",  type: "Dragon",   hp: 91,  attack: 134 },
  { id: 59,  name: "Arcanine",   type: "Fire",     hp: 90,  attack: 110 },
  { id: 65,  name: "Alakazam",   type: "Psychic",  hp: 55,  attack: 50  },
  { id: 68,  name: "Machamp",    type: "Fighting", hp: 90,  attack: 130 },
  { id: 76,  name: "Golem",      type: "Rock",     hp: 80,  attack: 120 },
  { id: 130, name: "Gyarados",   type: "Water",    hp: 95,  attack: 125 },
  { id: 148, name: "Dragonair",  type: "Dragon",   hp: 61,  attack: 84  },
];

export const TYPE_COLORS = {
  Grass:    { bg: "#28bf4b", badge: "#22c55e", text: "#86efac" },
  Fire:     { bg: "#e85912", badge: "#ef4444", text: "#fca5a5" },
  Water:    { bg: "#1659e0", badge: "#3b82f6", text: "#93c5fd" },
  Electric: { bg: "#e7bc11", badge: "#eab308", text: "#fde047" },
  Psychic:  { bg: "#dc9208", badge: "#a855f7", text: "#d8b4fe" },
  Normal:   { bg: "#aaa5a5", badge: "#9ca3af", text: "#e5e7eb" },
  Ghost:    { bg: "#f8f7fc", badge: "#7c3aed", text: "#c4b5fd" },
  Dragon:   { bg: "#f5aa2a", badge: "#6366f1", text: "#a5b4fc" },
  Fighting: { bg: "#ec1e1e", badge: "#dc2626", text: "#fca5a5" },
  Rock:     { bg: "#e88018", badge: "#d97706", text: "#fde68a" },
};

// Derive the type list once here so every component can import it
export const ALL_TYPES = [
  "All",
  ...Array.from(new Set(pokemons.map((p) => p.type))).sort(),
];