const planets = [
  {
    id: "sun",
    number: "00",
    symbol: "☼",
    color: "#ffc96e"
  },
  {
    id: "mercury",
    number: "01",
    symbol: "1",
    color: "#aaa59d"
  },
  {
    id: "venus",
    number: "02",
    symbol: "2",
    color: "#e3b777"
  },
  {
    id: "earth",
    number: "03",
    symbol: "3",
    color: "#66a8ed"
  },
  {
    id: "mars",
    number: "04",
    symbol: "4",
    color: "#d4775c"
  },
  {
    id: "jupiter",
    number: "05",
    symbol: "5",
    color: "#dfab83"
  },
  {
    id: "saturn",
    number: "06",
    symbol: "6",
    color: "#e0cc91"
  },
  {
    id: "uranus",
    number: "07",
    symbol: "7",
    color: "#91d6db"
  },
  {
    id: "neptune",
    number: "08",
    symbol: "8",
    color: "#617be0"
  }
];

// A few labels contain intentional inline markup (for example, the italic hero word).
const interfaceText = {
  uk: {
    languageLabel: "Мова інтерфейсу",
    topNote: "ПОЛЬОВИЙ ДОВІДНИК СОНЯЧНОЇ СИСТЕМИ",
    nasaLink: "Сонячна система NASA",
    neighborhood: "НАШ КОСМІЧНИЙ ДІМ",
    heroLine1: "Трохи космосу",
    heroLine2: "для <em>мандрів.</em>",
    intro: "Вісім планет, одна важлива зоря і безліч простору між ними. Обери світ і познайомся ближче.",
    fromSun: "ВІДСТАНЬ ВІД СОНЦЯ",
    orbitalYear: "ОРБІТАЛЬНИЙ ПЕРІОД",
    moons: "СУПУТНИКИ",
    previousPlanet: "Попередня планета",
    nextPlanet: "Наступна планета",
    planetHint: "Обери планету, щоб дослідити її орбіту",
    solarSystem: "Інтерактивна Сонячна система",
    solarBodies: "Сонце і вісім планет",
    solarSystemTitle: "СОНЯЧНА СИСТЕМА",
    notToScale: "МАСШТАБ УМОВНИЙ",
    choosePlanet: "Обрати планету",
    orbitalView: "ВИГЛЯД З ОРБІТИ",
    milkyWay: "ЧУМАЦЬКИЙ ШЛЯХ · 001",
    explorerFooter: "НЕКВАПЛИВА МАНДРІВКА НАШИМ КОСМІЧНИМ ДВОРОМ",
    pauseOrbits: "Призупинити орбіти",
    resumeOrbits: "Продовжити орбіти",
    skySection: "ЗОРЯНЕ НЕБО",
    zodiacTitle: "Знаки зодіаку<br>та сузір’я",
    zodiacIntro: "Дванадцять знайомих знаків і далекі зоряні візерунки, з якими вони пов’язані. Обери знак, щоб побачити його сузір’я.",
    zodiacSigns: "Знаки зодіаку",
    zodiacNote: "Знаки — це 12 рівних секторів екліптики в тропічній астрології, а сузір’я — реальні ділянки зоряного неба. Через прецесію їхні межі не збігаються; екліптика також проходить через Змієносця. Карта сузір’я схематична.",
    footerLeft: "ДЛЯ ДОПИТЛИВИХ <span class=\"footer-star\">✳</span>",
    footerRight: "НЕ КВАПСЯ. КОСМОС НЕ КВАПИТЬСЯ.",
    sourcesLabel: "ДЖЕРЕЛА:",
    constellation: "СУЗІР’Я",
    zodiacSign: "ЗНАК ЗОДІАКУ",
    starMap: "СХЕМА СУЗІР’Я · НЕ ТОЧНА КАРТА ЗІР"
  },
  en: {
    languageLabel: "Interface language",
    topNote: "A FIELD GUIDE TO OUR SOLAR SYSTEM",
    nasaLink: "NASA solar system",
    neighborhood: "OUR NEIGHBORHOOD",
    heroLine1: "A little space",
    heroLine2: "to <em>wander.</em>",
    intro: "Eight planets, one very important star, and a whole lot of nothing in between. Pick a world and take a closer look.",
    fromSun: "DISTANCE FROM SUN",
    orbitalYear: "LENGTH OF YEAR",
    moons: "KNOWN MOONS",
    previousPlanet: "Previous planet",
    nextPlanet: "Next planet",
    planetHint: "Select a planet to explore its orbit",
    solarSystem: "Interactive solar system",
    solarBodies: "The Sun and eight planets",
    solarSystemTitle: "THE SOLAR SYSTEM",
    notToScale: "NOT TO SCALE",
    choosePlanet: "Choose a planet",
    orbitalView: "ORBITAL VIEW",
    milkyWay: "THE MILKY WAY · 001",
    explorerFooter: "AN UNHURRIED TOUR OF OUR COSMIC BACKYARD",
    pauseOrbits: "Pause orbits",
    resumeOrbits: "Resume orbits",
    skySection: "THE NIGHT SKY",
    zodiacTitle: "Zodiac signs<br>& constellations",
    zodiacIntro: "Twelve familiar signs and the distant star patterns associated with them. Choose a sign to meet its constellation.",
    zodiacSigns: "Zodiac signs",
    zodiacNote: "Signs are 12 equal sections of the ecliptic in tropical astrology; constellations are real regions of the sky. Because of precession, they no longer line up, and the ecliptic also crosses Ophiuchus. Constellation sketches are illustrative.",
    footerLeft: "MADE FOR THE CURIOUS <span class=\"footer-star\">✳</span>",
    footerRight: "TAKE YOUR TIME. SPACE DOES.",
    sourcesLabel: "SOURCES:",
    constellation: "CONSTELLATION",
    zodiacSign: "ZODIAC SIGN",
    starMap: "CONSTELLATION SKETCH · NOT A STAR CHART"
  }
};

// Keep this tuple order in sync with selectPlanet: name, type, description,
// average solar distance, orbital period, known moons, and position.
const planetFacts = {
  uk: {
    sun: ["Сонце", "ЗОРЯ", "Зоря в центрі нашої системи. Її тяжіння утримує планети на орбітах, а світло долітає до Землі приблизно за вісім хвилин.", "—", "—", "—", "У ЦЕНТРІ ВСЬОГО"],
    mercury: ["Меркурій", "ПЛАНЕТА ЗЕМНОЇ ГРУПИ", "Найменша планета і найближча до Сонця. Її кратерована поверхня переживає і спекотні дні, і крижані ночі.", "57,9 млн км", "88 днів", "0", "1-ША ВІД СОНЦЯ"],
    venus: ["Венера", "ПЛАНЕТА ЗЕМНОЇ ГРУПИ", "Найяскравіша планета ховається за густими хмарами. Неконтрольований парниковий ефект робить Венеру найгарячішою планетою.", "108,2 млн км", "225 днів", "0", "2-ГА ВІД СОНЦЯ"],
    earth: ["Земля", "ПЛАНЕТА ЗЕМНОЇ ГРУПИ", "Наша блакитна домівка — єдине відоме місце з рідкою водою на поверхні та, поки що, єдиний знаний світ із життям.", "149,6 млн км", "365 днів", "1", "3-ТЯ ВІД СОНЦЯ"],
    mars: ["Марс", "ПЛАНЕТА ЗЕМНОЇ ГРУПИ", "Червона планета — холодна пустеля з давніми річковими долинами, велетенськими вулканами й двома крихітними супутниками.", "227,9 млн км", "687 днів", "2", "4-Й ВІД СОНЦЯ"],
    jupiter: ["Юпітер", "ГАЗОВИЙ ГІГАНТ", "Найбільша планета — газовий гігант із хмарами-смугами та Великою червоною плямою, штормом більшим за Землю.", "778,6 млн км", "11,9 року", "95", "5-Й ВІД СОНЦЯ"],
    saturn: ["Сатурн", "ГАЗОВИЙ ГІГАНТ", "Вражаючі кільця Сатурна складаються з криги й каміння. Планета настільки легка, що теоретично могла б плавати у воді.", "1,43 млрд км", "29,4 року", "146", "6-Й ВІД СОНЦЯ"],
    uranus: ["Уран", "КРИЖАНИЙ ГІГАНТ", "Крижаний блакитно-зелений світ обертається, лежачи на боці. Рік на Урані триває 84 земні роки.", "2,87 млрд км", "84 роки", "28", "7-Й ВІД СОНЦЯ"],
    neptune: ["Нептун", "КРИЖАНИЙ ГІГАНТ", "Темний, холодний і з надзвуковими вітрами — Нептун найвіддаленіший від Сонця. Один оберт навколо нього триває 165 років.", "4,50 млрд км", "165 років", "16", "8-Й ВІД СОНЦЯ"]
  },
  en: {
    sun: ["The Sun", "THE STAR", "The star at the center of our solar system. Its gravity holds everything in orbit, and its light takes about eight minutes to reach us.", "—", "—", "—", "CENTER OF IT ALL"],
    mercury: ["Mercury", "TERRESTRIAL PLANET", "The smallest planet is also the closest to the Sun. Its cratered surface swings between scorching days and freezing nights.", "57.9M km", "88 days", "0", "1ST FROM THE SUN"],
    venus: ["Venus", "TERRESTRIAL PLANET", "Our brightest planetary neighbor hides beneath thick clouds. A runaway greenhouse effect makes Venus the hottest planet.", "108.2M km", "225 days", "0", "2ND FROM THE SUN"],
    earth: ["Earth", "TERRESTRIAL PLANET", "Our pale blue dot is the only known world with liquid water on its surface — and, so far, the only place known to host life.", "149.6M km", "365 days", "1", "3RD FROM THE SUN"],
    mars: ["Mars", "TERRESTRIAL PLANET", "The red planet is a cold desert of ancient river valleys, giant volcanoes, and two tiny moons. Robotic explorers roam its surface.", "227.9M km", "687 days", "2", "4TH FROM THE SUN"],
    jupiter: ["Jupiter", "GAS GIANT", "King of the planets, Jupiter is a vast gas giant with swirling cloud bands and a storm, the Great Red Spot, larger than Earth.", "778.6M km", "11.9 years", "95", "5TH FROM THE SUN"],
    saturn: ["Saturn", "GAS GIANT", "Saturn's spectacular rings are made of countless pieces of ice and rock. The giant itself is so light it could float in water.", "1.43B km", "29.4 years", "146", "6TH FROM THE SUN"],
    uranus: ["Uranus", "ICE GIANT", "An icy, blue-green world that spins on its side. Uranus takes 84 years to circle the Sun, beneath a faint set of rings.", "2.87B km", "84 years", "28", "7TH FROM THE SUN"],
    neptune: ["Neptune", "ICE GIANT", "Dark, cold, and swept by supersonic winds, Neptune is the most distant planet. One orbit around the Sun takes 165 years.", "4.50B km", "165 years", "16", "8TH FROM THE SUN"]
  }
};

// These are tropical zodiac date ranges; they do not mark the Sun's current
// position against the named constellation.
const zodiacSigns = [
  { symbol: "♈", dates: ["21 березня – 19 квітня", "Mar 21 – Apr 19"], names: ["Овен", "Aries"], constellations: ["Овен", "Aries"], facts: ["Овен — невелике сузір’я Північної півкулі. Найяскравіша його зоря, Гамаль, є помаранчевим гігантом.", "Aries is a small northern constellation. Its brightest star, Hamal, is an orange giant."] },
  { symbol: "♉", dates: ["20 квітня – 20 травня", "Apr 20 – May 20"], names: ["Телець", "Taurus"], constellations: ["Телець", "Taurus"], facts: ["У Тельці сяють зоряне скупчення Плеяди та яскравий червонуватий Альдебаран.", "Taurus is home to the Pleiades star cluster and bright orange Aldebaran."] },
  { symbol: "♊", dates: ["21 травня – 20 червня", "May 21 – Jun 20"], names: ["Близнюки", "Gemini"], constellations: ["Близнюки", "Gemini"], facts: ["Дві помітні зорі сузір’я — Кастор і Поллукс. Насправді це складні системи з кількох зір.", "Its two standout stars, Castor and Pollux, are each multiple-star systems."] },
  { symbol: "♋", dates: ["21 червня – 22 липня", "Jun 21 – Jul 22"], names: ["Рак", "Cancer"], constellations: ["Рак", "Cancer"], facts: ["Рак — тьмяне зодіакальне сузір’я, у якому розташоване зоряне скупчення Ясла.", "Cancer is a faint zodiac constellation containing the Beehive Cluster."] },
  { symbol: "♌", dates: ["23 липня – 22 серпня", "Jul 23 – Aug 22"], names: ["Лев", "Leo"], constellations: ["Лев", "Leo"], facts: ["Яскрава зоря Регул позначає серце Лева. Лев добре помітний на весняному небі Північної півкулі.", "Bright Regulus marks the Lion's heart. Leo is prominent in the Northern Hemisphere's spring sky."] },
  { symbol: "♍", dates: ["23 серпня – 22 вересня", "Aug 23 – Sep 22"], names: ["Діва", "Virgo"], constellations: ["Діва", "Virgo"], facts: ["Діва — одне з найбільших сузір’їв. У його межах лежить скупчення галактик Діви.", "Virgo is one of the largest constellations and contains the Virgo Cluster of galaxies."] },
  { symbol: "♎", dates: ["23 вересня – 22 жовтня", "Sep 23 – Oct 22"], names: ["Терези", "Libra"], constellations: ["Терези", "Libra"], facts: ["Терези — єдине зодіакальне сузір’я, назване на честь неживого предмета, а не тварини чи персонажа.", "Libra is the only zodiac constellation named for an inanimate object rather than a creature or person."] },
  { symbol: "♏", dates: ["23 жовтня – 21 листопада", "Oct 23 – Nov 21"], names: ["Скорпіон", "Scorpio"], constellations: ["Скорпіон", "Scorpius"], facts: ["Вигнутий ланцюжок зір Скорпіона завершується Шау́лою. Поруч із сузір’ям проходить смуга Чумацького Шляху.", "Scorpius's curved tail ends at Shaula, with the bright band of the Milky Way nearby."] },
  { symbol: "♐", dates: ["22 листопада – 21 грудня", "Nov 22 – Dec 21"], names: ["Стрілець", "Sagittarius"], constellations: ["Стрілець", "Sagittarius"], facts: ["У напрямку Стрільця лежить центр Чумацького Шляху. Його зорі утворюють відомий астеризм «Чайник».", "The Milky Way's center lies in Sagittarius, whose stars form the familiar Teapot asterism."] },
  { symbol: "♑", dates: ["22 грудня – 19 січня", "Dec 22 – Jan 19"], names: ["Козоріг", "Capricorn"], constellations: ["Козоріг", "Capricornus"], facts: ["Козоріг — одне з найдавніше відомих сузір’їв. Його тьмяні зорі утворюють широку трикутну форму.", "Capricornus is one of the oldest known constellations; its faint stars make a broad triangular shape."] },
  { symbol: "♒", dates: ["20 січня – 18 лютого", "Jan 20 – Feb 18"], names: ["Водолій", "Aquarius"], constellations: ["Водолій", "Aquarius"], facts: ["Водолій — велике, але тьмяне сузір’я. У ньому розташовані кулясте скупчення M2 та туманність Сатурн.", "Aquarius is a large but faint constellation, home to the globular cluster M2 and the Saturn Nebula."] },
  { symbol: "♓", dates: ["19 лютого – 20 березня", "Feb 19 – Mar 20"], names: ["Риби", "Pisces"], constellations: ["Риби", "Pisces"], facts: ["Риби — велике сузір’я з тьмяними зорями. Весняне рівнодення зараз розташоване в його межах.", "Pisces is a large constellation of faint stars. The March equinox currently lies within its boundaries."] }
];

// Small, hand-drawn asterisms: normalized SVG points plus the line segments
// that make each pattern recognizable. These are illustrations, not star charts.
const starPatterns = [
  { stars: [[12, 29], [36, 23], [61, 40], [84, 33]], lines: [[0, 1], [1, 2], [2, 3]] }, // Aries
  { stars: [[16, 29], [38, 49], [63, 56], [78, 37], [89, 20], [23, 24], [29, 19], [34, 24]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7]] }, // Taurus
  { stars: [[24, 20], [46, 39], [27, 60], [69, 20], [48, 39], [72, 61]], lines: [[0, 1], [1, 2], [3, 4], [4, 5], [1, 4]] }, // Gemini
  { stars: [[20, 20], [42, 33], [62, 18], [77, 42], [58, 60], [34, 54]], lines: [[0, 1], [1, 2], [1, 3], [3, 4], [1, 5]] }, // Cancer
  { stars: [[14, 54], [30, 39], [43, 24], [54, 15], [61, 31], [47, 42], [63, 54], [81, 47], [74, 67]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [5, 6], [6, 7], [7, 8]] }, // Leo
  { stars: [[14, 52], [35, 35], [52, 48], [63, 26], [78, 18], [84, 49], [63, 66]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [2, 6]] }, // Virgo
  { stars: [[22, 28], [44, 18], [66, 27], [78, 51], [57, 64], [34, 57]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] }, // Libra
  { stars: [[17, 63], [32, 46], [46, 25], [60, 17], [69, 36], [79, 54], [62, 63], [46, 56], [35, 65]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]] }, // Scorpius
  { stars: [[20, 34], [34, 47], [52, 39], [68, 52], [81, 38], [68, 24], [49, 27], [35, 20]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 2], [6, 7]] }, // Sagittarius
  { stars: [[22, 22], [48, 17], [70, 30], [81, 54], [60, 68], [36, 62]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] }, // Capricornus
  { stars: [[14, 31], [31, 23], [45, 37], [62, 28], [78, 38], [67, 55], [47, 60], [28, 52]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]] }, // Aquarius
  { stars: [[15, 24], [35, 39], [56, 20], [75, 38], [84, 61], [56, 67], [35, 55], [18, 68]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 1]] } // Pisces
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
const zodiacGrid = document.querySelector("#zodiac-grid");
const constellationCard = document.querySelector("#constellation-card");

let activeIndex = 0;
let activeZodiacIndex = 0;
let locale = "uk";
let paused = false;

function selectPlanet(id) {
  const index = planetIds.indexOf(id);
  if (index < 0) return;

  activeIndex = index;
  const planet = planets[index];
  const [planetName, planetCategory, planetDescription, planetDistance, planetYear, planetMoons, planetOrder] = planetFacts[locale][id];

  name.textContent = planetName;
  category.textContent = planetCategory;
  number.textContent = planet.number;
  description.textContent = planetDescription;
  distance.textContent = planetDistance;
  year.textContent = planetYear;
  moons.textContent = planetMoons;
  order.textContent = planetOrder;
  symbol.textContent = planet.symbol;
  symbol.classList.toggle("sun-symbol", planet.id === "sun");
  symbol.style.setProperty("--planet-color", planet.color);

  document.querySelectorAll("[data-planet]").forEach((button) => {
    const selected = button.dataset.planet === id;
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("is-active", button.classList.contains("planet-tab") && selected);
    if (button.classList.contains("planet-tab")) {
      button.querySelector("span").textContent = planetFacts[locale][button.dataset.planet][0];
    } else {
      button.setAttribute("aria-label", locale === "uk"
        ? `Дізнатися про планету: ${planetFacts[locale][button.dataset.planet][0]}`
        : `Explore planet: ${planetFacts[locale][button.dataset.planet][0]}`);
    }
  });
}

function drawConstellation(index) {
  const { stars: points, lines: segments } = starPatterns[index];
  const lines = segments.map(([from, to]) => {
    const [x1, y1] = points[from];
    const [x2, y2] = points[to];
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"></line>`;
  }).join("");
  const stars = points.map(([x, y], starIndex) => `<circle cx="${x}" cy="${y}" r="${starIndex === 0 ? 2 : 1.5}"></circle>`).join("");
  return `<svg viewBox="0 0 100 80" aria-hidden="true">${lines}${stars}</svg>`;
}

function renderZodiac() {
  // Rebuild the small list and detail card together so locale changes keep the
  // selected sign in sync without maintaining a second copy of rendered state.
  zodiacGrid.innerHTML = zodiacSigns.map((sign, index) => `
    <button class="zodiac-tile${index === activeZodiacIndex ? " is-active" : ""}" type="button" data-zodiac="${index}" aria-pressed="${index === activeZodiacIndex}">
      <span class="zodiac-symbol" aria-hidden="true">${sign.symbol}\uFE0E</span>
      <span class="zodiac-tile-copy"><strong>${sign.names[locale === "uk" ? 0 : 1]}</strong><small>${sign.dates[locale === "uk" ? 0 : 1]}</small></span>
      <span class="zodiac-arrow" aria-hidden="true">↗</span>
    </button>
  `).join("");

  zodiacGrid.querySelectorAll("[data-zodiac]").forEach((button) => {
    button.addEventListener("click", () => {
      activeZodiacIndex = Number(button.dataset.zodiac);
      renderZodiac();
    });
  });

  const sign = zodiacSigns[activeZodiacIndex];
  const languageIndex = locale === "uk" ? 0 : 1;
  constellationCard.innerHTML = `
    <div class="constellation-card-top"><span>${interfaceText[locale].constellation}</span><span>${String(activeZodiacIndex + 1).padStart(2, "0")} / 12</span></div>
    <div class="constellation-visual">${drawConstellation(activeZodiacIndex)}<span>${sign.symbol}</span></div>
    <p class="constellation-sign-label">${interfaceText[locale].zodiacSign}</p>
    <h3>${sign.names[languageIndex]}</h3>
    <div class="constellation-name-row"><span>${interfaceText[locale].constellation}</span><strong>${sign.constellations[languageIndex]}</strong></div>
    <p class="constellation-fact">${sign.facts[languageIndex]}</p>
    <p class="constellation-date">${sign.dates[languageIndex]}</p>
    <p class="star-map-label">${interfaceText[locale].starMap}</p>
  `;
}

function setLocale(nextLocale) {
  if (!interfaceText[nextLocale]) return;
  locale = nextLocale;
  document.documentElement.lang = locale;
  document.title = locale === "uk" ? "Tiny Orbit — мандрівка космосом" : "Tiny Orbit — a little field guide to space";
  document.querySelector('meta[name="description"]').content = locale === "uk"
    ? "Інтерактивна мандрівка Сонячною системою та зоряним небом."
    : "A tiny interactive field guide to our solar system and the night sky.";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = interfaceText[locale][element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", interfaceText[locale][element.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-locale]").forEach((button) => {
    const selected = button.dataset.locale === locale;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  // Re-render the active planet and sign in the new language without losing
  // the visitor's place in either part of the guide.
  selectPlanet(planetIds[activeIndex]);
  renderZodiac();
  motionToggle.querySelector("span:last-child").textContent = interfaceText[locale][paused ? "resumeOrbits" : "pauseOrbits"];
}

document.querySelectorAll("[data-planet]").forEach((button) => {
  button.addEventListener("click", () => selectPlanet(button.dataset.planet));
});

[...document.querySelectorAll("[data-locale]")].forEach((button) => {
  button.addEventListener("click", () => setLocale(button.dataset.locale));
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
  motionToggle.querySelector("span:last-child").textContent = interfaceText[locale][paused ? "resumeOrbits" : "pauseOrbits"];
});

setLocale(locale);
