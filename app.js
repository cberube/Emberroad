const TOTAL_MILES = 820;
const TOWN_MILES = [135, 290, 455, 620];

const names = [
  "Aveline",
  "Borin",
  "Cael",
  "Dessa",
  "Elowen",
  "Fenric",
  "Garran",
  "Ilyra",
  "Jory",
  "Kaela",
  "Mira",
  "Nyle",
  "Orin",
  "Pella",
  "Rowan",
  "Tamsin",
  "Varek",
  "Ysra",
];

const callings = [
  { name: "Hearth-mender", skills: { healing: 3, charm: 1 } },
  { name: "Road warden", skills: { combat: 2, survival: 2 } },
  { name: "Hedge mage", skills: { magic: 3, lore: 1 } },
  { name: "River pilot", skills: { survival: 2, craft: 2 } },
  { name: "Ex-squire", skills: { combat: 3, craft: 1 } },
  { name: "Herbalist", skills: { healing: 2, survival: 2 } },
  { name: "Silver-tongued trader", skills: { charm: 3, lore: 1 } },
  { name: "Runecarver", skills: { lore: 2, craft: 2 } },
  { name: "Scout", skills: { survival: 3, combat: 1 } },
  { name: "Minstrel", skills: { charm: 2, healing: 1, lore: 1 } },
];

const vehicles = [
  {
    id: "barrow",
    name: "Ironbound wheelbarrow",
    cost: 35,
    capacity: 95,
    speed: 18,
    description: "Cheap and nimble, but one bad hill can make the whole company curse.",
  },
  {
    id: "cart",
    name: "Two-mule cart",
    cost: 90,
    capacity: 175,
    speed: 24,
    description: "A practical rig for careful families and modest dreams.",
  },
  {
    id: "wagon",
    name: "Ward-wagon",
    cost: 170,
    capacity: 290,
    speed: 29,
    description: "Roomy, reinforced, and slow to turn when trouble finds the road.",
  },
];

const supplies = [
  { id: "rations", name: "Rations", cost: 2, weight: 1, starting: 45 },
  { id: "tonics", name: "Healing tonics", cost: 12, weight: 1, starting: 3 },
  { id: "arrows", name: "Arrow bundles", cost: 5, weight: 1, starting: 5 },
  { id: "charms", name: "Ward charms", cost: 18, weight: 1, starting: 2 },
  { id: "tools", name: "Repair tools", cost: 15, weight: 3, starting: 2 },
];

const paces = {
  cautious: {
    name: "Cautious",
    speed: 0.72,
    rations: 0.75,
    fatigue: 3,
    eventChance: 0.55,
    injuryChance: 0,
    description: "Safest. Slower travel and lighter ration use.",
  },
  steady: {
    name: "Steady",
    speed: 1,
    rations: 1,
    fatigue: 5,
    eventChance: 0.72,
    injuryChance: 0.08,
    description: "Balanced. Small chance of road injuries.",
  },
  hard: {
    name: "Hard",
    speed: 1.28,
    rations: 1.35,
    fatigue: 9,
    eventChance: 0.84,
    injuryChance: 0.2,
    description: "Fast. More food use and higher injury risk.",
  },
};

const towns = [
  {
    name: "Highbrook",
    text: "A bridge town of wet boots, warm bread, and gossip from every road.",
  },
  {
    name: "Cinderford",
    text: "The smiths here work by red glass furnaces fed from an old dragon scar.",
  },
  {
    name: "Moonwell Priory",
    text: "Bell towers rise among silver pines. Pilgrims leave tokens at the spring.",
  },
  {
    name: "Lastwatch",
    text: "The final royal outpost. Beyond its palisade, maps become suggestions.",
  },
];

const events = [
  {
    title: "A ford swollen by mountain rain",
    text: "White water batters the stones. The far bank is close enough to tempt you and loud enough to warn you.",
    options: [
      {
        label: "Caulk the vehicle and cross carefully",
        need: "craft",
        supply: "tools",
        good: "The repairs hold. You lose time, but nothing else.",
        bad: "Water floods the load bed and sweeps supplies away.",
        successEffect: { days: 1 },
        failureEffect: { days: 1, rations: -10, arrows: -2 },
      },
      {
        label: "Search upstream for a safer crossing",
        need: "survival",
        good: "Your scout finds a gravel bar by dusk.",
        bad: "The detour becomes a miserable loop through sucking mud.",
        successEffect: { days: 1 },
        failureEffect: { days: 2, fatigue: 12 },
      },
      {
        label: "Pay ferrymen with silver and humility",
        need: "charm",
        cost: 18,
        good: "They accept a fair price and sing all the way across.",
        bad: "The ferrymen overcharge you and pretend not to hear the complaint.",
        successEffect: {},
        failureEffect: { gold: -10 },
      },
    ],
  },
  {
    title: "Bandits under a blue banner",
    text: "Masked riders block the pass. Their captain bows as if robbery were courtly business.",
    options: [
      {
        label: "Stand your ground",
        need: "combat",
        supply: "arrows",
        good: "A sharp volley convinces the riders to seek easier prey.",
        bad: "The skirmish is brief, ugly, and costly.",
        successEffect: {},
        failureEffect: { wounds: 22, gold: -20 },
      },
      {
        label: "Parley like merchants",
        need: "charm",
        good: "You trade jokes, rumors, and a little coin for safe passage.",
        bad: "They like your politeness but prefer your purse.",
        successEffect: { gold: -12 },
        failureEffect: { gold: -45 },
      },
      {
        label: "Raise a ward charm and flee",
        need: "magic",
        supply: "charms",
        good: "The charm flares bright enough to spook the horses.",
        bad: "The ward sputters, and panic scatters the company.",
        successEffect: {},
        failureEffect: { fatigue: 16, rations: -8 },
      },
    ],
  },
  {
    title: "Wyvern shadow over the ridge",
    text: "A hunting cry splits the afternoon. Something vast circles behind the sun.",
    options: [
      {
        label: "Hide beneath canvas and branches",
        need: "survival",
        good: "The beast passes over you, bored and hungry elsewhere.",
        bad: "It spots movement and rakes the camp before climbing away.",
        successEffect: {},
        failureEffect: { wounds: 26, rations: -12 },
      },
      {
        label: "Weave a glamour of empty road",
        need: "magic",
        supply: "charms",
        good: "The air shivers, and the wyvern dives at an illusion.",
        bad: "The spell twists back, leaving everyone dizzy and afraid.",
        successEffect: {},
        failureEffect: { fatigue: 18 },
      },
      {
        label: "Drive it off with arrows",
        need: "combat",
        supply: "arrows",
        good: "One lucky shot makes the wyvern reconsider its meal.",
        bad: "Arrows glance from scale, and the beast answers in blood.",
        successEffect: { arrows: -1 },
        failureEffect: { wounds: 34, arrows: -3 },
      },
    ],
  },
  {
    title: "A merchant caravan with lantern oxen",
    text: "The caravan master offers trade, news, and a guarded place by the evening fires.",
    options: [
      {
        label: "Trade for supplies",
        need: "charm",
        good: "You bargain well and leave with full sacks.",
        bad: "The prices sting, but the supplies are real.",
        successEffect: { gold: -20, rations: 18, tonics: 1 },
        failureEffect: { gold: -28, rations: 8 },
      },
      {
        label: "Share lore of the road",
        need: "lore",
        good: "Their mapmaker marks a hidden shortcut on your chart.",
        bad: "The old tales disagree, and you waste a morning arguing routes.",
        successEffect: { miles: 28 },
        failureEffect: { days: 1 },
      },
      {
        label: "Offer repairs for pay",
        need: "craft",
        good: "A cracked axle becomes coin in your hand.",
        bad: "The work takes longer than promised.",
        successEffect: { gold: 30 },
        failureEffect: { gold: 10, days: 1 },
      },
    ],
  },
  {
    title: "Fever in the low marsh",
    text: "Mosquitoes rise in humming clouds. By midnight, someone is shaking with cold in the warm dark.",
    options: [
      {
        label: "Brew a careful remedy",
        need: "healing",
        supply: "tonics",
        good: "The fever breaks before dawn.",
        bad: "The remedy helps, but weakness lingers.",
        successEffect: { fatigue: -8 },
        failureEffect: { fatigue: 14, wounds: 14 },
      },
      {
        label: "Leave the marsh immediately",
        need: "survival",
        good: "Hard marching gets you to clean air by noon.",
        bad: "The forced pace punishes everyone.",
        successEffect: { fatigue: 8 },
        failureEffect: { fatigue: 22, rations: -6 },
      },
      {
        label: "Ask the old stones for guidance",
        need: "lore",
        good: "Carved warnings lead you around the worst pools.",
        bad: "The stones are older than kindness.",
        successEffect: {},
        failureEffect: { days: 1, wounds: 18 },
      },
    ],
  },
  {
    title: "A broken shrine beside the road",
    text: "Vines clutch a shrine to a forgotten star. Offerings lie in the dust, untouched by birds.",
    options: [
      {
        label: "Restore the shrine",
        need: "craft",
        supply: "tools",
        good: "A quiet blessing settles over the company.",
        bad: "Stonework bites fingers, and the blessing stays silent.",
        successEffect: { fatigue: -14, wounds: -12, days: 1 },
        failureEffect: { days: 1, wounds: 8 },
      },
      {
        label: "Read the star-script",
        need: "lore",
        good: "The inscription names a safe spring ahead.",
        bad: "The old grammar tangles your route.",
        successEffect: { rations: 10 },
        failureEffect: { days: 1 },
      },
      {
        label: "Leave an honest coin",
        need: "charm",
        cost: 8,
        good: "The road feels lighter for a while.",
        bad: "Nothing answers, except the wind.",
        successEffect: { fatigue: -8 },
        failureEffect: { gold: -8 },
      },
    ],
  },
  {
    title: "Pixie lights in the blackthorn",
    text: "Green-gold lights bob between thorn trees after sunset. They keep pace with the company and giggle whenever someone looks away.",
    options: [
      {
        label: "Follow the lights to see what they want",
        need: "lore",
        good: "The lights lead you to a hidden berry hollow and vanish with a rude little bow.",
        bad: "The lights lead you in circles until moonset.",
        successEffect: { rations: 12 },
        failureEffect: { days: 1, fatigue: 8 },
      },
      {
        label: "Charm them with a song and a story",
        need: "charm",
        good: "The pixies adore the performance and leave a pouch of bright coins.",
        bad: "They heckle all night and steal breakfast for sport.",
        successEffect: { gold: 18 },
        failureEffect: { rations: -8 },
      },
      {
        label: "Ward the camp and ignore them",
        need: "magic",
        supply: "charms",
        good: "The ward holds, and the lights drift away before dawn.",
        bad: "The ward buzzes like angry bees and no one sleeps well.",
        successEffect: {},
        failureEffect: { fatigue: 12 },
      },
    ],
  },
  {
    title: "An overturned spice cart",
    text: "A cart lies cracked beside the road, spilling saffron, pepper, and blue salt. Its owner limps nearby, furious but alive.",
    options: [
      {
        label: "Repair the cart for a fair fee",
        need: "craft",
        supply: "tools",
        good: "You set the axle straight, and the merchant pays gladly.",
        bad: "The repair holds poorly, and payment comes with complaints.",
        successEffect: { gold: 36 },
        failureEffect: { gold: 10, days: 1 },
      },
      {
        label: "Treat the merchant's injury",
        need: "healing",
        supply: "tonics",
        good: "The merchant insists you take provisions for the kindness.",
        bad: "The injury is worse than it looks and costs the day.",
        successEffect: { rations: 16 },
        failureEffect: { days: 1, fatigue: 8 },
      },
      {
        label: "Negotiate for damaged goods",
        need: "charm",
        good: "You trade a little labor for valuable spice tins.",
        bad: "The merchant has a sharp eye and sharper prices.",
        successEffect: { gold: 22 },
        failureEffect: { gold: -8 },
      },
    ],
  },
  {
    title: "A stone giant's toll",
    text: "A boulder rises, unfolds arms, and asks for a toll in a voice like a landslide. It claims the road is its blanket.",
    options: [
      {
        label: "Recite the old road-rights",
        need: "lore",
        good: "The giant remembers the treaty and sheepishly lifts its feet from the road.",
        bad: "The giant remembers a different treaty and argues until the sun is low.",
        successEffect: {},
        failureEffect: { days: 1 },
      },
      {
        label: "Impress it with strength of arms",
        need: "combat",
        good: "A bold show convinces the giant you are too troublesome to flatten.",
        bad: "The giant flicks a warning pebble the size of a chair.",
        successEffect: {},
        failureEffect: { wounds: 24, tools: -1 },
      },
      {
        label: "Offer food and polite company",
        need: "charm",
        good: "The giant shares a shortcut known only to very tall people.",
        bad: "The giant enjoys the company and keeps you talking for hours.",
        successEffect: { rations: -6 },
        failureEffect: { rations: -10, days: 1 },
      },
    ],
  },
  {
    title: "A bridge of sleeping roots",
    text: "Massive roots knot across a ravine like a bridge. They creak softly, as if dreaming of storms.",
    options: [
      {
        label: "Cross one at a time with guide ropes",
        need: "survival",
        good: "Everyone crosses safely, though no one enjoys looking down.",
        bad: "A root shifts, and packs tumble into the ravine.",
        successEffect: {},
        failureEffect: { rations: -10, tools: -1 },
      },
      {
        label: "Ask the roots for passage",
        need: "magic",
        good: "The roots stiffen into a smooth green span.",
        bad: "The roots wake cranky and shake the crossing.",
        successEffect: {},
        failureEffect: { fatigue: 16, wounds: 16 },
      },
      {
        label: "Build a safer rope crossing",
        need: "craft",
        supply: "tools",
        good: "The work is slow, but the crossing is secure.",
        bad: "The lashings slip and must be rebuilt twice.",
        successEffect: { days: 1 },
        failureEffect: { days: 2, fatigue: 10 },
      },
    ],
  },
  {
    title: "A mooncalf caught in a snare",
    text: "A pale, soft-eyed beast with antlers like glass is tangled in an old hunter's snare. It bleats like a silver bell.",
    options: [
      {
        label: "Cut it free carefully",
        need: "survival",
        good: "The mooncalf bounds away, then returns with edible tubers in its mouth.",
        bad: "It panics, kicks, and bolts through your packs.",
        successEffect: { rations: 14 },
        failureEffect: { wounds: 12 },
      },
      {
        label: "Soothe and treat its wounds",
        need: "healing",
        good: "The creature's blessing eases old aches in the company.",
        bad: "The magic in its blood reacts badly to mortal medicine.",
        successEffect: { wounds: -16, fatigue: -10 },
        failureEffect: { fatigue: 10 },
      },
      {
        label: "Study the hunter's signs",
        need: "lore",
        good: "The snare marks reveal a trapper path that saves time.",
        bad: "The marks are territorial warnings you understand too late.",
        successEffect: { miles: 22 },
        failureEffect: { wounds: 14 },
      },
    ],
  },
  {
    title: "A haunted milestone",
    text: "A milestone whispers every name carved into it. By midnight, it starts whispering the names of your company.",
    options: [
      {
        label: "Lay the spirits to rest",
        need: "healing",
        good: "A hush falls. The road feels less lonely afterward.",
        bad: "The spirits quiet only after a long, uneasy vigil.",
        successEffect: { fatigue: -10 },
        failureEffect: { days: 1, fatigue: 8 },
      },
      {
        label: "Decode the carved names",
        need: "lore",
        good: "The names form a warning about a washed-out road ahead.",
        bad: "The inscription gives you a headache and a useless detour.",
        successEffect: { miles: 18 },
        failureEffect: { days: 1 },
      },
      {
        label: "Break the haunting with a ward charm",
        need: "magic",
        supply: "charms",
        good: "The milestone cracks, and the whispers end.",
        bad: "The charm snaps back with a cold flash.",
        successEffect: {},
        failureEffect: { fatigue: 14 },
      },
    ],
  },
  {
    title: "A tournament camp on the roadside",
    text: "Bright pennants fly over a meadow where minor nobles duel, boast, and wager beside cooking fires.",
    options: [
      {
        label: "Enter a friendly bout",
        need: "combat",
        good: "Your champion wins applause and a purse of coin.",
        bad: "The bout is friendly until someone forgets the blunt edge.",
        successEffect: { gold: 40 },
        failureEffect: { wounds: 18 },
      },
      {
        label: "Perform for the camp",
        need: "charm",
        good: "The crowd tosses coins and shares supper.",
        bad: "A rival performer turns the crowd chilly.",
        successEffect: { gold: 20, rations: 10 },
        failureEffect: { fatigue: 8 },
      },
      {
        label: "Offer repairs to armor and tack",
        need: "craft",
        good: "Dented helms and split straps become a tidy profit.",
        bad: "The work is steady, but the nobles haggle like misers.",
        successEffect: { gold: 28 },
        failureEffect: { days: 1, gold: 8 },
      },
    ],
  },
  {
    title: "Ashfall from the eastern peaks",
    text: "Gray ash drifts from the mountains, soft as snow and bitter on the tongue. Tracks vanish beneath it.",
    options: [
      {
        label: "Navigate by wind and slope",
        need: "survival",
        good: "You keep the road despite the blanketed ground.",
        bad: "The company wanders blind through choking dust.",
        successEffect: {},
        failureEffect: { fatigue: 18, days: 1 },
      },
      {
        label: "Seal the supplies and push on",
        need: "craft",
        supply: "tools",
        good: "Canvas and careful knots save the food from spoilage.",
        bad: "Ash seeps into sacks and ruins a portion of the stores.",
        successEffect: {},
        failureEffect: { rations: -14 },
      },
      {
        label: "Read the omen in the falling ash",
        need: "magic",
        good: "The ash curls into symbols that reveal safer weather ahead.",
        bad: "The omen is clear only after you choose poorly.",
        successEffect: { miles: 16 },
        failureEffect: { fatigue: 12 },
      },
    ],
  },
  {
    title: "A silent royal courier",
    text: "A rider in torn royal colors appears at dusk, mute from fear and clutching a sealed dispatch.",
    options: [
      {
        label: "Tend the courier and hear the warning",
        need: "healing",
        supply: "tonics",
        good: "The courier recovers enough to warn you about raiders ahead.",
        bad: "The courier lives, but fever steals the details.",
        successEffect: { fatigue: -8 },
        failureEffect: { days: 1 },
      },
      {
        label: "Inspect the dispatch seal",
        need: "lore",
        good: "The dispatch names a patrol route you can safely follow.",
        bad: "Breaking the seal earns suspicious looks at the next town.",
        successEffect: { miles: 26 },
        failureEffect: { gold: -12 },
      },
      {
        label: "Escort the courier to a watch post",
        need: "combat",
        good: "The watch rewards your protection and shares supplies.",
        bad: "Trouble follows the courier's trail.",
        successEffect: { gold: 24, rations: 12 },
        failureEffect: { wounds: 16 },
      },
    ],
  },
];

let state;

const els = {
  day: document.querySelector("#day-stat"),
  miles: document.querySelector("#mile-stat"),
  gold: document.querySelector("#gold-stat"),
  pace: document.querySelector("#pace-stat"),
  progress: document.querySelector("#progress-fill"),
  nextStop: document.querySelector("#next-stop"),
  capacityMeter: document.querySelector("#capacity-meter"),
  inventory: document.querySelector("#inventory-list"),
  party: document.querySelector("#party-list"),
  setupParty: document.querySelector("#setup-party"),
  vehicles: document.querySelector("#vehicle-options"),
  shop: document.querySelector("#supply-shop"),
  warning: document.querySelector("#setup-warning"),
  event: document.querySelector("#event-card"),
  location: document.querySelector("#location-banner"),
  market: document.querySelector("#town-market"),
  log: document.querySelector("#log-list"),
  tabs: {
    setup: document.querySelector("#tab-setup"),
    road: document.querySelector("#tab-road"),
    log: document.querySelector("#tab-log"),
  },
  screens: {
    setup: document.querySelector("#setup-screen"),
    road: document.querySelector("#road-screen"),
    log: document.querySelector("#log-screen"),
  },
};

function rand(max) {
  return Math.floor(Math.random() * max);
}

function pick(list) {
  return list[rand(list.length)];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function makeCharacter(usedNames) {
  let name = pick(names);
  while (usedNames.has(name)) name = pick(names);
  usedNames.add(name);

  const calling = pick(callings);
  return {
    id: crypto.randomUUID(),
    name,
    calling: calling.name,
    health: 100,
    fatigue: 0,
    skills: { ...calling.skills },
  };
}

function newState() {
  const usedNames = new Set();
  const party = Array.from({ length: 4 }, () => makeCharacter(usedNames));
  const inventory = Object.fromEntries(supplies.map((item) => [item.id, item.starting]));
  return {
    screen: "setup",
    day: 1,
    miles: 0,
    gold: 130,
    vehicle: "cart",
    pace: "steady",
    slowdownDays: 0,
    inventory,
    party,
    log: ["Day 1: Your company gathers at Dawnspire's east market."],
    pendingEvent: null,
    lastNotice: null,
    journeyStarted: false,
    townOpen: false,
    townIndex: -1,
    gameOver: false,
    won: false,
  };
}

function liveParty() {
  return state.party.filter((member) => member.health > 0);
}

function partySkill(skill) {
  return liveParty().reduce((total, member) => total + (member.skills[skill] || 0), 0);
}

function vehicle() {
  return vehicles.find((item) => item.id === state.vehicle);
}

function inventoryWeight() {
  return supplies.reduce((total, item) => total + state.inventory[item.id] * item.weight, 0);
}

function addLog(text) {
  state.log.unshift(`Day ${state.day}: ${text}`);
}

function showScreen(name) {
  if (name === "setup" && state.journeyStarted) return;
  state.screen = name;
  Object.entries(els.screens).forEach(([key, node]) => node.classList.toggle("is-active", key === name));
  Object.entries(els.tabs).forEach(([key, node]) => node.classList.toggle("is-active", key === name));
}

function render() {
  const currentVehicle = vehicle();
  document.body.classList.toggle("journey-started", state.journeyStarted);
  els.tabs.setup.disabled = state.journeyStarted;
  els.tabs.road.disabled = !state.journeyStarted;
  els.day.textContent = state.day;
  els.miles.textContent = `${state.miles} / ${TOTAL_MILES}`;
  els.gold.textContent = state.gold;
  els.pace.textContent = currentVehicle ? renderPaceStat() : "Unchosen";
  els.progress.style.width = `${clamp((state.miles / TOTAL_MILES) * 100, 0, 100)}%`;
  els.nextStop.innerHTML = renderNextStop();
  els.capacityMeter.innerHTML = renderCapacityMeter();

  els.inventory.innerHTML = supplies
    .map((item) => {
      const emptyRations = item.id === "rations" && state.inventory[item.id] === 0;
      if (item.id === "tonics") {
        const canUseTonic = state.inventory.tonics > 0 && state.slowdownDays > 0 && !state.gameOver;
        return `<button class="inventory-action" type="button" data-use-tonic ${canUseTonic ? "" : "disabled"}>
          <span>${item.name}</span>
          <strong>${state.inventory[item.id]}</strong>
        </button>`;
      }
      return `<div class="${emptyRations ? "is-empty-rations" : ""}"><span>${item.name}</span><strong>${state.inventory[item.id]}</strong></div>`;
    })
    .join("");

  els.party.innerHTML = state.party
    .map((member) => {
      const alive = member.health > 0;
      return `<div class="party-row ${alive ? "" : "is-dead"}">
        <strong>${member.name}</strong>
        <span>${member.calling}${alive ? "" : " - fallen"}</span>
        <div class="skill-pills">${Object.entries(member.skills)
          .map(([skill, value]) => `<b>${skill} ${value}</b>`)
          .join("")}</div>
        <div class="health-bar"><div style="width:${clamp(member.health, 0, 100)}%"></div></div>
      </div>`;
    })
    .join("");

  renderSetup();
  renderRoad();
  renderLog();
}

function renderSetup() {
  els.setupParty.innerHTML = state.party
    .map(
      (member) => `<article class="character-card">
        <strong>${member.name}</strong>
        <span>${member.calling}</span>
        <div class="skill-pills">${Object.entries(member.skills)
          .map(([skill, value]) => `<b>${skill} ${value}</b>`)
          .join("")}</div>
      </article>`,
    )
    .join("");

  els.vehicles.innerHTML = vehicles
    .map(
      (item) => `<article class="choice-card ${state.vehicle === item.id ? "is-selected" : ""}">
        <div>
          <strong>${item.name}</strong>
          <p>${item.description}</p>
          <p>Cost ${item.cost} gold. Capacity ${item.capacity}. Speed ${item.speed} miles per day.</p>
        </div>
        <button class="small-button" type="button" data-vehicle="${item.id}">Choose</button>
      </article>`,
    )
    .join("");

  els.shop.innerHTML = supplies
    .map(
      (item) => `<div class="choice-card qty-row">
        <div>
          <strong>${item.name}</strong>
          <p>${item.cost} gold each. Weight ${item.weight}.</p>
        </div>
        <button type="button" data-buy="${item.id}">+</button>
        <strong>${state.inventory[item.id]}</strong>
        <button type="button" data-sell="${item.id}">-</button>
      </div>`,
    )
    .join("");

  const currentVehicle = vehicle();
  const overCapacity = inventoryWeight() > currentVehicle.capacity;
  els.warning.textContent = overCapacity
    ? `You are carrying ${inventoryWeight()} weight with only ${currentVehicle.capacity} capacity.`
    : "";
}

function renderRoad() {
  const town = currentTown();
  if (!town) state.townOpen = false;
  els.location.innerHTML = town
    ? `<h2>${town.name}</h2><p>${town.text}</p>`
    : `<h2>${roadRegion()}</h2><p>${roadDescription()}</p>`;

  document.querySelector("#town-button").disabled = !town || state.gameOver;
  document.querySelector("#travel-button").disabled = Boolean(state.pendingEvent) || state.gameOver;
  document.querySelector("#rest-button").disabled = Boolean(state.pendingEvent) || state.gameOver;
  document.querySelector("#forage-button").disabled = Boolean(state.pendingEvent) || state.gameOver;
  renderPaceControls();

  if (state.gameOver) {
    renderTownMarket(null);
    els.event.innerHTML = state.won
      ? `<h2>You founded Thornmere Village</h2><p>The last royal marker falls behind you. Your company raises tents, digs the first well, and names the wind-bent hill that will become home.</p><p class="result-good">Victory.</p>`
      : `<h2>The road grows quiet</h2><p>No one remains to carry the charter east. Dawnspire's promise ends somewhere behind you on the long road.</p><p class="result-bad">Defeat.</p>`;
    return;
  }

  if (state.pendingEvent) {
    renderEvent();
    renderTownMarket(town);
    return;
  }

  els.event.innerHTML = state.lastNotice
    ? `<div class="outcome-card ${state.lastNotice.tone}">
        <p class="panel-label">${state.lastNotice.label}</p>
        <h2>${state.lastNotice.title}</h2>
        <p>${state.lastNotice.text}</p>
        ${state.lastNotice.details ? `<p class="outcome-details">${state.lastNotice.details}</p>` : ""}
      </div>`
    : `<h2>The road waits</h2><p>Choose how to spend the day. At the current pace, travel consumes ${travelRations()} rations. Rest consumes ${dailyRations()} rations. Towns are safe places to recover and resupply.</p>`;
  renderTownMarket(town);
}

function renderPaceControls() {
  document.querySelectorAll("[data-pace]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.pace === state.pace);
    button.disabled = Boolean(state.pendingEvent) || state.gameOver;
  });
}

function renderEvent() {
  const event = state.pendingEvent;
  const priorNotice = state.lastNotice
    ? `<div class="road-summary ${state.lastNotice.tone}">
        <p class="panel-label">${state.lastNotice.label}</p>
        <strong>${state.lastNotice.title}</strong>
        <p>${state.lastNotice.details || state.lastNotice.text}</p>
      </div>`
    : "";
  els.event.innerHTML = `${priorNotice}<h2>${event.title}</h2><p>${event.text}</p>
    <div class="event-options">${event.options
      .map((option, index) => {
        const skill = partySkill(option.need);
        const supplyText = option.supply ? ` Uses ${labelForSupply(option.supply)}.` : "";
        const goldNeeded = goldNeededForOption(option);
        const costText = goldNeeded ? ` Requires ${goldNeeded} gold.` : "";
        const cannotAfford = goldNeeded > state.gold;
        return `<button type="button" data-option="${index}" ${cannotAfford ? "disabled" : ""}>
          ${option.label}
          <small>${option.need} ${skill}.${supplyText}${costText}${cannotAfford ? " You cannot afford this." : ""}</small>
        </button>`;
      })
      .join("")}</div>`;
}

function renderLog() {
  els.log.innerHTML = state.log.map((item) => `<li>${item}</li>`).join("");
}

function roadRegion() {
  if (state.miles < 180) return "The Crownroad";
  if (state.miles < 390) return "The Ashen Vales";
  if (state.miles < 610) return "The Moonwood Road";
  return "The Untamed March";
}

function roadDescription() {
  if (state.miles < 180) return "Paved stones run between farms, shrines, and watch posts still loyal to Dawnspire.";
  if (state.miles < 390) return "Black soil and red grass mark the old battlegrounds where fire magic sank into the earth.";
  if (state.miles < 610) return "Ancient trees crowd the road. At night, blue moths shine like fallen stars.";
  return "The road thins into track, track into memory. The wilderness is close enough to smell.";
}

function currentTown() {
  const index = TOWN_MILES.findIndex((mile) => state.miles >= mile && state.miles < mile + 35);
  state.townIndex = index;
  return index >= 0 ? towns[index] : null;
}

function labelForSupply(id) {
  return supplies.find((item) => item.id === id).name.toLowerCase();
}

function renderNextStop() {
  const nextTownIndex = TOWN_MILES.findIndex((mile) => mile > state.miles);
  if (nextTownIndex >= 0) {
    const distance = TOWN_MILES[nextTownIndex] - state.miles;
    return `<span>Next safe stop</span><strong>${towns[nextTownIndex].name}</strong><small>${distance} miles away</small>`;
  }

  const remaining = TOTAL_MILES - state.miles;
  return remaining > 0
    ? `<span>Next safe stop</span><strong>Thornmere Reach</strong><small>${remaining} miles to the wilderness edge</small>`
    : `<span>Journey complete</span><strong>Thornmere Reach</strong><small>Village founded</small>`;
}

function renderCapacityMeter() {
  const used = inventoryWeight();
  const cap = vehicle().capacity;
  const percent = clamp((used / cap) * 100, 0, 100);
  const overloaded = used > cap;

  return `<div class="capacity-meter__label">
      <span>Load</span>
      <strong class="${overloaded ? "is-overloaded" : ""}">${used} / ${cap}</strong>
    </div>
    <div class="capacity-meter__track" aria-label="Vehicle load">
      <div class="${overloaded ? "is-overloaded" : ""}" style="width:${percent}%"></div>
    </div>
    <small>${overloaded ? `${used - cap} over capacity` : `${cap - used} capacity free`}</small>`;
}

function currentPace() {
  return paces[state.pace];
}

function renderPaceStat() {
  const slowdown = state.slowdownDays > 0 ? `, slowed ${state.slowdownDays}d` : "";
  return `${currentPace().name}${slowdown}`;
}

function goldNeededForOption(option) {
  const explicitCost = option.cost || 0;
  const successCost = option.successEffect?.gold && option.successEffect.gold < 0 ? Math.abs(option.successEffect.gold) : 0;
  const failureCost = option.failureEffect?.gold && option.failureEffect.gold < 0 ? Math.abs(option.failureEffect.gold) : 0;
  return explicitCost + Math.max(successCost, failureCost);
}

function snapshotState() {
  return {
    day: state.day,
    miles: state.miles,
    gold: state.gold,
    slowdownDays: state.slowdownDays,
    inventory: { ...state.inventory },
    health: state.party.reduce((total, member) => total + member.health, 0),
  };
}

function summarizeChanges(before) {
  const changes = [];
  const dayDelta = state.day - before.day;
  const mileDelta = state.miles - before.miles;
  const goldDelta = state.gold - before.gold;
  const slowdownDelta = state.slowdownDays - before.slowdownDays;
  const healthDelta = state.party.reduce((total, member) => total + member.health, 0) - before.health;

  if (dayDelta) changes.push(`${dayDelta > 0 ? "+" : ""}${dayDelta} day`);
  if (mileDelta) changes.push(`${mileDelta > 0 ? "+" : ""}${mileDelta} miles`);
  if (goldDelta) changes.push(`${goldDelta > 0 ? "+" : ""}${goldDelta} gold`);
  if (healthDelta) changes.push(`${healthDelta > 0 ? "+" : ""}${healthDelta} party health`);
  if (slowdownDelta) changes.push(`${slowdownDelta > 0 ? "+" : ""}${slowdownDelta} slowed days`);

  supplies.forEach((item) => {
    const delta = state.inventory[item.id] - before.inventory[item.id];
    if (delta) changes.push(`${delta > 0 ? "+" : ""}${delta} ${item.name.toLowerCase()}`);
  });

  return changes.length ? changes.join(", ") : "No major resources changed.";
}

function setNotice(label, title, text, tone = "neutral", details = "") {
  state.lastNotice = { label, title, text, tone, details };
}

function useHealingTonic() {
  if (state.inventory.tonics <= 0 || state.slowdownDays <= 0 || state.gameOver) return;

  const before = snapshotState();
  const curedDays = state.slowdownDays;
  state.inventory.tonics -= 1;
  state.slowdownDays = 0;
  healParty(6);
  addLog(`You use a healing tonic to cure the slowing injury.`);
  setNotice(
    "Tonic used",
    "The injury mends",
    "A bitter healing tonic steadies the injured traveler. The company can move at full pace again.",
    "good",
    `${summarizeChanges(before)}. Cleared ${curedDays} slowed day${curedDays === 1 ? "" : "s"}.`,
  );
  render();
}

function dailyRations() {
  return liveParty().length * 2;
}

function travelRations() {
  return Math.max(1, Math.ceil(dailyRations() * currentPace().rations));
}

function consumeRations(multiplier = 1) {
  const needed = Math.max(1, Math.ceil(dailyRations() * multiplier));
  state.inventory.rations -= needed;
  if (state.inventory.rations < 0) {
    const hunger = Math.abs(state.inventory.rations) * 4;
    state.inventory.rations = 0;
    const healthLost = harmParty(hunger, "Hunger weakens the company.");
    addLog(`The company runs out of rations. Hunger costs the party ${healthLost} health.`);
    return healthLost;
  }
  return 0;
}

function harmParty(amount, reason) {
  const living = liveParty();
  if (!living.length) return 0;
  const target = pick(living);
  const before = target.health;
  target.health = clamp(target.health - amount, 0, 100);
  const healthLost = before - target.health;
  if (target.health === 0) {
    addLog(`${target.name} has fallen. ${reason}`);
  } else {
    addLog(`${target.name} loses ${healthLost} health. ${reason}`);
  }
  return healthLost;
}

function healParty(amount) {
  liveParty().forEach((member) => {
    member.health = clamp(member.health + amount, 0, 100);
    member.fatigue = clamp(member.fatigue - amount, 0, 100);
  });
}

function recoverFatigue(amount) {
  liveParty().forEach((member) => {
    member.fatigue = clamp(member.fatigue - amount, 0, 100);
  });
}

function fatigueParty(amount) {
  liveParty().forEach((member) => {
    member.fatigue = clamp(member.fatigue + amount, 0, 100);
    if (member.fatigue >= 80) member.health = clamp(member.health - 8, 0, 100);
  });
}

function applyEffect(effect) {
  if (!effect) return;
  state.day += effect.days || 0;
  state.gold = Math.max(0, state.gold + (effect.gold || 0));
  state.miles = clamp(state.miles + (effect.miles || 0), 0, TOTAL_MILES);

  supplies.forEach((item) => {
    if (effect[item.id]) {
      state.inventory[item.id] = Math.max(0, state.inventory[item.id] + effect[item.id]);
    }
  });

  if (effect.wounds) {
    if (effect.wounds > 0) harmParty(effect.wounds, "The choice goes poorly.");
    if (effect.wounds < 0) healParty(Math.abs(effect.wounds));
  }

  if (effect.fatigue) {
    if (effect.fatigue > 0) fatigueParty(effect.fatigue);
    if (effect.fatigue < 0) recoverFatigue(Math.abs(effect.fatigue));
  }
}

function rollTravelInjury() {
  const pace = currentPace();
  if (Math.random() >= pace.injuryChance) return null;

  const injuries = [
    {
      title: "A broken ankle slows the road",
      text: "A loose stone turns underfoot. The company loses time building a crutch and dividing the extra work.",
      harm: 16,
      slowdownDays: 4,
    },
    {
      title: "A wagon stumble jars everyone",
      text: "The trail drops without warning, sending people and packs hard against the vehicle frame.",
      harm: 12,
      slowdownDays: 2,
    },
    {
      title: "Exhaustion takes its price",
      text: "The hard pace leaves one traveler shaking and pale by sundown.",
      harm: 10,
      slowdownDays: 3,
    },
  ];

  const injury = pick(injuries);
  const healthLost = harmParty(injury.harm, "A travel injury slows the company.");
  state.slowdownDays = Math.max(state.slowdownDays, injury.slowdownDays);
  addLog(`${injury.title}. The party loses ${healthLost} health and is slowed for ${injury.slowdownDays} days.`);
  return { ...injury, healthLost };
}

function checkEnd() {
  if (state.miles >= TOTAL_MILES) {
    state.miles = TOTAL_MILES;
    state.gameOver = true;
    state.won = true;
    addLog("You reach Thornmere Reach and begin the first village council.");
  }

  if (liveParty().length === 0) {
    state.gameOver = true;
    state.won = false;
    addLog("The last member of the company has fallen.");
  }
}

function travel() {
  state.townOpen = false;
  const before = snapshotState();
  const pace = currentPace();
  const slowedToday = state.slowdownDays > 0;
  state.day += 1;
  const hungerDamage = consumeRations(pace.rations);
  const loadPenalty = inventoryWeight() > vehicle().capacity ? 8 : 0;
  const slowdownPenalty = slowedToday ? 8 : 0;
  const miles = Math.max(5, Math.round(vehicle().speed * pace.speed + rand(12) - 4 - loadPenalty - slowdownPenalty));
  state.miles = clamp(state.miles + miles, 0, TOTAL_MILES);
  fatigueParty(pace.fatigue);
  const injury = rollTravelInjury();
  if (slowedToday) state.slowdownDays = Math.max(0, state.slowdownDays - 1);
  addLog(`You travel ${miles} miles through ${roadRegion()} at a ${pace.name.toLowerCase()} pace.`);
  setNotice(
    "Travel",
    `${miles} miles onward`,
    hungerDamage
      ? `The company presses through ${roadRegion()} at a ${pace.name.toLowerCase()} pace, but hunger bites hard after the last rations are gone.`
      : `The company presses through ${roadRegion()} at a ${pace.name.toLowerCase()} pace. Boots ache, wheels complain, and the horizon shifts a little farther east.`,
    hungerDamage || injury ? "bad" : "neutral",
    `${summarizeChanges(before)}${hungerDamage ? `. Hunger cost the party ${hungerDamage} health.` : ""}${injury ? ` ${injury.text}` : ""}`,
  );

  if (!currentTown() && Math.random() < pace.eventChance && !state.gameOver) {
    state.pendingEvent = structuredClone(pick(events));
    addLog(`An encounter interrupts the road: ${state.pendingEvent.title}.`);
  }

  checkEnd();
  render();
}

function rest() {
  state.townOpen = false;
  const before = snapshotState();
  state.day += 1;
  const hungerDamage = consumeRations();
  healParty(12);
  addLog("You make camp, mend socks, tend bruises, and sleep under watch.");
  setNotice(
    "Camp",
    hungerDamage ? "Hungry rest" : "A guarded night's rest",
    hungerDamage
      ? "The campfire burns low, but empty bellies make sleep thin and restless."
      : "The campfire burns low, watches pass without alarm, and the company recovers what strength it can.",
    hungerDamage ? "bad" : "good",
    `${summarizeChanges(before)}${hungerDamage ? `. Hunger cost the party ${hungerDamage} health.` : ""}`,
  );
  if (Math.random() < 0.22) state.pendingEvent = structuredClone(pick(events));
  checkEnd();
  render();
}

function forage() {
  state.townOpen = false;
  const before = snapshotState();
  state.day += 1;
  const score = partySkill("survival") + rand(8);
  if (score >= 8) {
    const found = 8 + rand(13);
    state.inventory.rations += found;
    addLog(`Foragers return with ${found} rations worth of roots, mushrooms, and small game.`);
    setNotice(
      "Forage",
      "The wilds provide",
      `The foragers return with ${found} rations worth of roots, mushrooms, and small game.`,
      "good",
      summarizeChanges(before),
    );
  } else {
    fatigueParty(10);
    addLog("The foragers return tired and empty-handed.");
    setNotice(
      "Forage",
      "Empty hands",
      "The foragers search until dusk, but the land keeps its pantry hidden.",
      "bad",
      summarizeChanges(before),
    );
  }
  if (Math.random() < 0.3) state.pendingEvent = structuredClone(pick(events));
  checkEnd();
  render();
}

function resolveOption(index) {
  const event = state.pendingEvent;
  const option = event.options[index];
  const before = snapshotState();
  const goldNeeded = goldNeededForOption(option);
  if (goldNeeded > state.gold) {
    setNotice(
      "Cannot afford",
      event.title,
      `That choice requires ${goldNeeded} gold, but the company only has ${state.gold}.`,
      "bad",
    );
    render();
    return;
  }
  let score = partySkill(option.need) + rand(10);
  let possible = true;

  if (option.supply) {
    if (state.inventory[option.supply] > 0) {
      state.inventory[option.supply] -= 1;
      score += 2;
    } else {
      score -= 3;
      possible = false;
    }
  }

  if (option.cost) {
    if (state.gold >= option.cost) {
      state.gold -= option.cost;
      score += 1;
    } else {
      score -= 4;
      possible = false;
    }
  }

  const success = score >= 8;
  const outcomeEffect = success ? option.successEffect : option.failureEffect;
  applyEffect(outcomeEffect);
  const resultText = `${success ? option.good : option.bad}${possible ? "" : " You lacked the ideal resource."}`;
  addLog(`${event.title}: ${resultText}`);
  setNotice(
    success ? "Success" : "Trouble",
    event.title,
    resultText,
    success ? "good" : "bad",
    `${option.need} roll total: ${score}. ${summarizeChanges(before)}`,
  );
  state.pendingEvent = null;
  checkEnd();
  render();
}

function openTownMarket() {
  const town = currentTown();
  if (!town) return;
  state.townOpen = true;
  renderTownMarket(town);
}

function closeTownMarket() {
  state.townOpen = false;
  render();
}

function renderTownMarket(town = currentTown()) {
  if (!town || !state.townOpen || state.gameOver) {
    els.market.classList.remove("is-active");
    els.market.innerHTML = "";
    return;
  }

  els.market.classList.add("is-active");
  els.market.innerHTML = `<div class="market-heading">
      <h3>${town.name} market</h3>
      <button class="small-button" type="button" data-town-close>Close</button>
    </div>
    <p>Safe walls, higher prices, and enough gossip to make the road feel shorter.</p>
    <div class="market-actions">
      <button class="secondary-button" type="button" data-town-buy="rations">Buy 15 rations - 36 gold</button>
      <button class="secondary-button" type="button" data-town-buy="tonics">Buy tonic - 16 gold</button>
      <button class="secondary-button" type="button" data-town-buy="arrows">Buy arrows - 8 gold</button>
      <button class="secondary-button" type="button" data-town-rest>Rest safely - 20 gold</button>
    </div>`;
}

function townBuy(kind) {
  const before = snapshotState();
  const costs = { rations: 36, tonics: 16, arrows: 8 };
  const gains = { rations: 15, tonics: 1, arrows: 1 };
  if (state.gold < costs[kind]) {
    addLog("You cannot afford that purchase.");
    setNotice("Town", "Not enough gold", "The merchant smiles thinly and waits for real coin.", "bad");
    render();
    return;
  }
  state.gold -= costs[kind];
  state.inventory[kind] += gains[kind];
  addLog(`You buy ${gains[kind]} ${labelForSupply(kind)}.`);
  setNotice(
    "Town",
    "Supplies purchased",
    `You buy ${gains[kind]} ${labelForSupply(kind)} before returning to the street.`,
    "good",
    summarizeChanges(before),
  );
  render();
}

function townRest() {
  const before = snapshotState();
  if (state.gold < 20) {
    addLog("The innkeeper will not accept promises as payment.");
    setNotice("Town", "No room on credit", "The innkeeper will not accept promises as payment.", "bad");
    render();
    return;
  }
  state.gold -= 20;
  state.day += 1;
  healParty(26);
  addLog("A safe inn, hot stew, and clean linen restore the company.");
  setNotice(
    "Town",
    "Rested behind walls",
    "A safe inn, hot stew, and clean linen restore the company.",
    "good",
    summarizeChanges(before),
  );
  render();
}

function startJourney() {
  if (inventoryWeight() > vehicle().capacity) {
    els.warning.textContent = "Your load is too heavy for the chosen vehicle.";
    return;
  }
  state.journeyStarted = true;
  els.tabs.road.disabled = false;
  els.tabs.setup.disabled = true;
  addLog(`You leave Dawnspire with a ${vehicle().name.toLowerCase()}.`);
  setNotice(
    "Departure",
    "The capital falls behind",
    `You leave Dawnspire with a ${vehicle().name.toLowerCase()} and a charter for land beyond the last watchtower.`,
    "neutral",
  );
  showScreen("road");
  render();
}

function resetGame() {
  state = newState();
  els.market.classList.remove("is-active");
  showScreen("setup");
  render();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.pace) {
    state.pace = target.dataset.pace;
    setNotice(
      "Pace",
      `${currentPace().name} pace selected`,
      currentPace().description,
      state.pace === "hard" ? "bad" : state.pace === "cautious" ? "good" : "neutral",
      `Travel will use ${travelRations()} rations per day.`,
    );
    render();
    return;
  }

  if (target.hasAttribute("data-use-tonic")) {
    useHealingTonic();
    return;
  }

  if (target.dataset.vehicle) {
    if (state.journeyStarted) return;
    const oldVehicle = vehicle();
    const nextVehicle = vehicles.find((item) => item.id === target.dataset.vehicle);
    const tradeInGold = state.gold + oldVehicle.cost;
    if (tradeInGold < nextVehicle.cost) {
      els.warning.textContent = `You need ${nextVehicle.cost - tradeInGold} more gold for that vehicle.`;
      return;
    }
    state.gold += oldVehicle.cost;
    state.vehicle = nextVehicle.id;
    state.gold -= vehicle().cost;
    render();
  }

  if (target.dataset.buy) {
    if (state.journeyStarted) return;
    const item = supplies.find((supply) => supply.id === target.dataset.buy);
    if (state.gold >= item.cost) {
      state.gold -= item.cost;
      state.inventory[item.id] += 1;
    }
    render();
  }

  if (target.dataset.sell) {
    if (state.journeyStarted) return;
    const item = supplies.find((supply) => supply.id === target.dataset.sell);
    if (state.inventory[item.id] > 0) {
      state.inventory[item.id] -= 1;
      state.gold += Math.floor(item.cost * 0.65);
    }
    render();
  }

  if (target.dataset.option) resolveOption(Number(target.dataset.option));
  if (target.dataset.townBuy) townBuy(target.dataset.townBuy);
  if (target.hasAttribute("data-town-rest")) townRest();
  if (target.hasAttribute("data-town-close")) closeTownMarket();
});

document.querySelector("#reroll-party").addEventListener("click", () => {
  if (state.journeyStarted) return;
  state.party = newState().party;
  addLog("The company roster changes before departure.");
  render();
});

document.querySelector("#start-journey").addEventListener("click", startJourney);
document.querySelector("#travel-button").addEventListener("click", travel);
document.querySelector("#rest-button").addEventListener("click", rest);
document.querySelector("#forage-button").addEventListener("click", forage);
document.querySelector("#town-button").addEventListener("click", openTownMarket);
document.querySelector("#new-game").addEventListener("click", resetGame);

els.tabs.setup.addEventListener("click", () => showScreen("setup"));
els.tabs.road.addEventListener("click", () => showScreen("road"));
els.tabs.log.addEventListener("click", () => showScreen("log"));

resetGame();
