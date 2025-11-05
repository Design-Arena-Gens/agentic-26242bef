export type Planet = {
  name: string;
  description: string;
  color: string;
  radius: number; // relative to Earth radius (1 = Earth)
  distance: number; // in millions of km
  orbitalPeriod: number; // in Earth days
  rotationPeriod: number; // in Earth hours (absolute value)
};

export const planets: Planet[] = [
  {
    name: "Mercury",
    description:
      "Swift and sun-scorched, Mercury is a cratered world with extreme temperature swings.",
    color: "#a7a7a7",
    radius: 0.38,
    distance: 57.9,
    orbitalPeriod: 88,
    rotationPeriod: 1407.6,
  },
  {
    name: "Venus",
    description:
      "Our sister planet spins backwards beneath a thick acidic atmosphere and blistering heat.",
    color: "#f5deb3",
    radius: 0.95,
    distance: 108.2,
    orbitalPeriod: 224.7,
    rotationPeriod: -5832.5,
  },
  {
    name: "Earth",
    description:
      "The only known world with life, Earth balances oceans, continents, and a protective atmosphere.",
    color: "#3b82f6",
    radius: 1,
    distance: 149.6,
    orbitalPeriod: 365.2,
    rotationPeriod: 23.9,
  },
  {
    name: "Mars",
    description:
      "The rusty desert planet sports towering volcanoes and the largest canyon in the solar system.",
    color: "#ef4444",
    radius: 0.53,
    distance: 227.9,
    orbitalPeriod: 687,
    rotationPeriod: 24.6,
  },
  {
    name: "Jupiter",
    description:
      "Gas giant ruler with raging storms and a retinue of over 90 moons, including volcanic Io.",
    color: "#facc15",
    radius: 11.21,
    distance: 778.6,
    orbitalPeriod: 4331,
    rotationPeriod: 9.9,
  },
  {
    name: "Saturn",
    description:
      "Majestic Saturn's icy ring system spans hundreds of thousands of kilometers.",
    color: "#fde68a",
    radius: 9.45,
    distance: 1433.5,
    orbitalPeriod: 10747,
    rotationPeriod: 10.7,
  },
  {
    name: "Uranus",
    description:
      "An ice giant tipped on its side, Uranus rolls through space with a pale blue hue.",
    color: "#22d3ee",
    radius: 4.01,
    distance: 2872.5,
    orbitalPeriod: 30589,
    rotationPeriod: -17.2,
  },
  {
    name: "Neptune",
    description:
      "Deep blue Neptune howls with supersonic winds and hosts the fastest storms in the solar system.",
    color: "#2563eb",
    radius: 3.88,
    distance: 4495.1,
    orbitalPeriod: 59800,
    rotationPeriod: 16.1,
  },
];
