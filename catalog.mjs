import { disasterGuides } from "./content/disasters.mjs";
import { medicalGuides } from "./content/medical.mjs";
import { rescueGuides } from "./content/rescue.mjs";
import { safetyGuides } from "./content/safety.mjs";
import { withIllustratedDemos } from "./content/storyboards.mjs";

export const categories = [
  ["fire-smoke-explosions", "Fire, Smoke & Explosions", "fire"],
  ["urgent-medical", "Urgent Medical", "medical"],
  ["trauma-and-burns", "Trauma & Burns", "trauma"],
  ["pregnancy-childbirth-newborns", "Pregnancy, Childbirth & Newborns", "pregnancy"],
  ["assault-and-threats", "Assault & Immediate Threats", "shield"],
  ["mental-health-and-welfare", "Mental Health & Welfare", "heart"],
  ["poisoning-and-hazardous-materials", "Poisoning & Hazardous Materials", "hazard"],
  ["road-rail-and-aviation", "Road, Rail & Aviation", "road"],
  ["water-and-maritime-rescue", "Water & Maritime Rescue", "water"],
  ["search-rescue-and-entrapment", "Search, Rescue & Entrapment", "rescue"],
  ["severe-weather-and-disasters", "Severe Weather & Natural Disasters", "weather"],
  ["buildings-utilities-and-infrastructure", "Buildings, Utilities & Infrastructure", "building"],
  ["crowds-and-mass-casualties", "Crowds & Mass Casualties", "crowd"],
  ["public-health-and-contamination", "Public Health & Contamination", "health"],
  ["animal-and-environmental-incidents", "Animal & Environmental Incidents", "animal"],
  ["unknown-or-other", "Unknown or Other", "unknown"],
].map(([id, title, symbol]) => ({ id, title, symbol }));

export const incidents = [
  {
    id: "house-or-apartment-fire",
    category: "fire-smoke-explosions",
    title: "House or apartment fire",
    symbol: "fire",
    summary: "A fire inside a home can fill rooms and escape routes with smoke very quickly.",
    notice: "If fire or heavy smoke blocks your exit, close the door between you and the fire. Call 112 with your floor and room, and signal from a window if safe.",
    sources: [["Ready.gov: Home fires", "https://www.ready.gov/home-fires"]],
    steps: [
      {
        id: "fire-leave",
        title: "Leave by a clear exit",
        self: "Get out by a clear route. Close doors behind you if you can do so safely. Use stairs, not a lift.",
        helping: "Warn people as you leave or from a safe place outside. Do not enter a burning building.",
        demo: {
          alt: "A person moves out of a building through a clear exit.",
          caption: "Use a clear exit. Do not go into heavy smoke.",
        },
      },
      {
        id: "fire-call",
        title: "Call 112 from outside",
        action: "Give the exact address and the last known location of anyone still inside. Stay out until firefighters say it is safe.",
        demo: {
          alt: "A person outside a building uses a phone to call 112.",
          caption: "From outside, call 112. Give the address and report anyone trapped.",
        },
      },
    ],
  },
  {
    id: "acid-attack",
    category: "assault-and-threats",
    alsoIn: ["poisoning-and-hazardous-materials"],
    title: "Acid attack",
    symbol: "hazard",
    summary: "A corrosive liquid on the skin or in an eye can continue to injure tissue until it is washed away.",
    notice: "Get away from the attacker. Do not touch the liquid or runoff, and do not try to neutralize it with another chemical.",
    sources: [["NHS: Acid and chemical burns", "https://www.nhs.uk/conditions/acid-and-chemical-burns/"]],
    steps: [
      {
        id: "acid-safe",
        title: "Get to safety and call 112",
        self: "Move away from the attacker. Call 112 for police and medical help, or ask someone nearby to call.",
        helping: "Do not approach the attacker. Once safe, ask another person to call for help while rinsing begins.",
        demo: {
          alt: "A person moves away from danger and toward a phone displaying 112.",
          caption: "Move away from danger. Call 112 for police and medical help.",
        },
      },
      {
        id: "acid-rinse",
        title: "Start rinsing immediately",
        action: "Use plenty of cool or lukewarm running water. For an eye, gently hold the lids open and direct runoff away from the other eye. Keep rinsing while getting help and follow emergency instructions.",
        precaution: "Carefully remove loose contaminated clothing if possible without spreading the chemical. Do not pull off anything stuck to the skin.",
        demo: {
          alt: "Clean running water rinses a splash on an arm.",
          caption: "Start rinsing with clean running water. Keep rinsing while getting help.",
        },
      },
    ],
  },
  {
    id: "suspected-radiation-exposure",
    category: "poisoning-and-hazardous-materials",
    title: "Suspected radiation exposure",
    symbol: "radiation",
    summary: "A suspected radiation source or an official alert about a radioactive release calls for different actions.",
    notice: "Do not handle a suspected source. Follow emergency responders or official alerts, and do not return to investigate.",
    sources: [
      ["Atomic Energy Regulatory Board: Radiation symbol", "https://aerb.gov.in/english/radiation-symbol"],
      ["CDC: What to do in a radiation emergency", "https://www.cdc.gov/radiation-emergencies/response/get-inside.html"],
    ],
    steps: [
      {
        id: "radiation-away",
        title: "Move away from a suspected source",
        self: "Get away without touching or moving the item. From safety, call 112 and tell responders where it is.",
        helping: "Warn others from a safe distance. Do not approach the item or enter a restricted area to help.",
        demo: {
          alt: "A person moves away from a radiation warning symbol.",
          caption: "Move away without touching the source. Report it from safety.",
        },
      },
      {
        id: "radiation-shelter",
        title: "Get inside during a public radiation emergency",
        action: "If authorities announce a radioactive release in your area, get inside a substantial building, stay away from windows, and follow official instructions.",
        demo: {
          alt: "A person moves inside a building and checks an official alert.",
          caption: "For an area-wide radiation emergency, get inside and follow official alerts.",
        },
      },
    ],
  },
  ...withIllustratedDemos([...medicalGuides, ...safetyGuides, ...rescueGuides, ...disasterGuides]),
];
