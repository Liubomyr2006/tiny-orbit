const planets = [
  {
    id: "sun",
    name: "The Sun",
    category: "THE STAR",
    number: "00",
    description: "The star at the center of our solar system. Its gravity holds everything in orbit, and its light takes about eight minutes to reach us.",
    distance: "—",
    year: "—",
    moons: "—",
    order: "CENTER OF IT ALL",
    symbol: "☼",
    color: "#ffc96e"
  },
  {
    id: "mercury",
    name: "Mercury",
    category: "TERRESTRIAL PLANET",
    number: "01",
    description: "The smallest planet is also the closest to the Sun. Its cratered surface swings between scorching days and freezing nights.",
    distance: "57.9M km",
    year: "88 days",
    moons: "0",
    order: "1ST FROM THE SUN",
    symbol: "1",
    color: "#aaa59d"
  },
  {
    id: "venus",
    name: "Venus",
    category: "TERRESTRIAL PLANET",
    number: "02",
    description: "Our brightest planetary neighbor hides beneath thick clouds. A runaway greenhouse effect makes Venus the hottest planet.",
    distance: "108.2M km",
    year: "225 days",
    moons: "0",
    order: "2ND FROM THE SUN",
    symbol: "2",
    color: "#e3b777"
  },
  {
    id: "earth",
    name: "Earth",
    category: "TERRESTRIAL PLANET",
    number: "03",
    description: "Our pale blue dot is the only known world with liquid water on its surface — and, so far, the only place known to host life.",
    distance: "149.6M km",
    year: "365 days",
    moons: "1",
    order: "3RD FROM THE SUN",
    symbol: "3",
    color: "#66a8ed"
  },
  {
    id: "mars",
    name: "Mars",
    category: "TERRESTRIAL PLANET",
    number: "04",
    description: "The red planet is a cold desert of ancient river valleys, giant volcanoes, and two tiny moons. Robotic explorers roam its surface.",
    distance: "227.9M km",
    year: "687 days",
    moons: "2",
    order: "4TH FROM THE SUN",
    symbol: "4",
    color: "#d4775c"
  },
  {
    id: "jupiter",
    name: "Jupiter",
    category: "GAS GIANT",
    number: "05",
    description: "King of the planets, Jupiter is a vast gas giant with swirling cloud bands and a storm, the Great Red Spot, larger than Earth.",
    distance: "778.6M km",
    year: "11.9 years",
    moons: "95",
    order: "5TH FROM THE SUN",
    symbol: "5",
    color: "#dfab83"
  },
  {
    id: "saturn",
    name: "Saturn",
    category: "GAS GIANT",
    number: "06",
    description: "Saturn's spectacular rings are made of countless pieces of ice and rock. The giant itself is so light it could float in water.",
    distance: "1.43B km",
    year: "29.4 years",
    moons: "146",
    order: "6TH FROM THE SUN",
    symbol: "6",
    color: "#e0cc91"
  },
  {
    id: "uranus",
    name: "Uranus",
    category: "ICE GIANT",
    number: "07",
    description: "An icy, blue-green world that spins on its side. Uranus takes 84 years to circle the Sun, beneath a faint set of rings.",
    distance: "2.87B km",
    year: "84 years",
    moons: "28",
    order: "7TH FROM THE SUN",
    symbol: "7",
    color: "#91d6db"
  },
  {
    id: "neptune",
    name: "Neptune",
    category: "ICE GIANT",
    number: "08",
    description: "Dark, cold, and swept by supersonic winds, Neptune is the most distant planet. One orbit around the Sun takes 165 years.",
    distance: "4.50B km",
    year: "165 years",
    moons: "16",
    order: "8TH FROM THE SUN",
    symbol: "8",
    color: "#617be0"
  }
];

const planetIds = planets.map(({ id }) => id);
const scene = document.querySelector("#space-scene");
const name = document.querySelector("#planet-name");
const category = document.querySelector("#planet-category");
const number = document.querySelector("#planet-number");
const description = document.querySelector("#planet-description");
const distance = document.querySelector("#planet-distance");
const year = document.querySelector("#planet-year");
const moons = document.querySelector("#planet-moons");
const order = document.querySelector("#planet-order");
const symbol = document.querySelector("#planet-symbol");
const motionToggle = document.querySelector("#motion-toggle");

let activeIndex = 0;
let paused = false;

function selectPlanet(id) {
  const index = planetIds.indexOf(id);
  if (index < 0) return;

  activeIndex = index;
  const planet = planets[index];

  name.textContent = planet.name;
  category.textContent = planet.category;
  number.textContent = planet.number;
  description.textContent = planet.description;
  distance.textContent = planet.distance;
  year.textContent = planet.year;
  moons.textContent = planet.moons;
  order.textContent = planet.order;
  symbol.textContent = planet.symbol;
  symbol.classList.toggle("sun-symbol", planet.id === "sun");
  symbol.style.setProperty("--planet-color", planet.color);

  document.querySelectorAll("[data-planet]").forEach((button) => {
    const selected = button.dataset.planet === id;
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("is-active", button.classList.contains("planet-tab") && selected);
  });
}

document.querySelectorAll("[data-planet]").forEach((button) => {
  button.addEventListener("click", () => selectPlanet(button.dataset.planet));
});

document.querySelector("#previous-planet").addEventListener("click", () => {
  selectPlanet(planetIds[(activeIndex - 1 + planets.length) % planets.length]);
});

document.querySelector("#next-planet").addEventListener("click", () => {
  selectPlanet(planetIds[(activeIndex + 1) % planets.length]);
});

motionToggle.addEventListener("click", () => {
  paused = !paused;
  scene.classList.toggle("is-paused", paused);
  motionToggle.setAttribute("aria-pressed", String(paused));
  motionToggle.querySelector(".motion-icon").textContent = paused ? "▶" : "Ⅱ";
  motionToggle.querySelector("span:last-child").textContent = paused ? "Resume orbits" : "Pause orbits";
});
