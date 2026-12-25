const references = {
  firstAid: ["American Heart Association and American Red Cross: First aid guidelines", "https://professional.heart.org/en/science-news/2024-aha-and-american-red-cross-guidelines-for-first-aid/top-things-to-know"],
  indiaFirstAid: ["Indian Red Cross Society: First aid manuals and training", "https://www.indianredcross.org/ircs/program/FirstAid/"],
  cpr: ["American Heart Association: CPR and choking guidance", "https://newsroom.heart.org/facts/cpr-cardiopulmonary-resuscitation-and-updated-guidelines-2025"],
  infantCpr: ["St John Ambulance: Infant CPR", "https://www.sja.org.uk/first-aid-advice/baby-cpr/"],
  asthma: ["NHS: Asthma and asthma attacks", "https://www.nhs.uk/conditions/asthma/"],
  allergy: ["NHS: Anaphylaxis", "https://www.nhs.uk/conditions/anaphylaxis/"],
  seizure: ["CDC: Seizure first aid", "https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html"],
  stroke: ["NHS: Symptoms of stroke", "https://www.nhs.uk/conditions/stroke/symptoms/"],
  glucose: ["NHS: Low blood sugar", "https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/"],
  sepsis: ["CDC: Signs and symptoms of sepsis", "https://www.cdc.gov/sepsis/about/index.html"],
  head: ["NHS: Head injury and concussion", "https://www.nhs.uk/conditions/head-injury-and-concussion/"],
  burns: ["NHS: Burns and scalds", "https://www.nhs.uk/conditions/burns-and-scalds/"],
  eye: ["NHS: Eye injuries", "https://www.nhs.uk/conditions/eye-injuries/"],
  pregnancy: ["CDC: Urgent maternal warning signs", "https://www.cdc.gov/hearher/maternal-warning-signs/index.html"],
  delivery: ["South Eastern Sydney Local Health District: Birth before arrival", "https://www.seslhd.health.nsw.gov.au/sites/default/files/documents/RHW-CLIN065-BornBeforeArrivalBBA.pdf"],
  fire: ["Ready.gov: Home fires", "https://www.ready.gov/home-fires"],
  delhiFire: ["Delhi Fire Service: In case of fire", "https://dfs.delhi.gov.in/dfs/general-information"],
  grease: ["U.S. Fire Administration: Cooking fire safety", "https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/cooking/index.html"],
  vehicleFire: ["U.S. Fire Administration: Vehicle fire safety", "https://www.usfa.fema.gov/prevention/vehicle-fires/"],
  evFire: ["U.S. Fire Administration: Electric vehicle incidents", "https://www.usfa.fema.gov/blog/emergency-response-to-electric-vehicle-incidents/"],
  wildfire: ["Ready.gov: Wildfires", "https://www.ready.gov/wildfires"],
  disasters: ["NDMA: Disaster safety guidance", "https://sachet.ndma.gov.in/DosDont"],
  ndrf: ["National Disaster Response Force: Disaster awareness", "https://ndrf.gov.in/en/disaster-awareness-e-content"],
  erSS: ["Ministry of Home Affairs: Emergency Response Support System", "https://www.mha.gov.in/emergency-response-support-system-erss"],
  activeThreat: ["FBI: Active attacker safety", "https://www.fbi.gov/how-we-can-help-you/active-shooter-safety-resources/active-shooter-event-quick-reference-guide"],
  bomb: ["CISA: Suspicious activity and items", "https://www.cisa.gov/topics/physical-security/bombing-prevention/suspicious-activity-and-items"],
  women: ["Ministry of Women and Child Development: Women Helpline", "https://www.wcd.gov.in/public/offerings/women--helpline--scheme"],
  survivor: ["RAINN: Supporting survivors of sexual violence", "https://rainn.org/show-up-speak-out-step-in/show-up-to-help-survivors-heal/"],
  child: ["Ministry of Women and Child Development: Child Helpline", "https://www.wcd.gov.in/public/offerings/child-helpline-1098"],
  missing: ["NCMEC: Reporting a missing child", "https://www.ncmec.org/MissingChild"],
  selfHarm: ["NIMH: Helping someone having thoughts of suicide", "https://www.nimh.nih.gov/health/publications/5-action-steps-to-help-someone-having-thoughts-of-suicide"],
  mental: ["Ministry of Health and Family Welfare: Tele-MANAS", "https://pib.gov.in/PressReleseDetailm.aspx?PRID=2321522&lang=1&reg=1"],
  poison: ["AIIMS New Delhi: National Poisons Information Centre", "https://www.aiims.edu/index.php/en/pharmacology_npic"],
  poisonAid: ["National Capital Poison Center: First aid for poisoning", "https://www.poison.org/first-aid-for-poisonings"],
  overdose: ["CDC: Reversing an opioid overdose with naloxone", "https://www.cdc.gov/stop-overdose/caring/naloxone.html"],
  chemical: ["NHS: Acid and chemical burns", "https://www.nhs.uk/conditions/acid-and-chemical-burns/"],
  chemicalRelease: ["CDC: Chemical emergency response", "https://www.cdc.gov/chemical-emergencies/response/index.html"],
  co: ["CDC: Carbon monoxide poisoning", "https://www.cdc.gov/carbon-monoxide/about/index.html"],
  gas: ["PHMSA: Responding to a gas pipeline leak", "https://www.phmsa.dot.gov/safety-awareness/pipeline/pipeline-leak-recognition-and-what-do"],
  electrical: ["CDC: Electrical hazards", "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-from-electrical-hazards.html"],
  road: ["UK Highway Code: First aid on the road", "https://www.gov.uk/guidance/the-highway-code/annex-7-first-aid-on-the-road"],
  rail: ["Ministry of Railways: RailMadad assistance", "https://pib.gov.in/PressReleasePage.aspx?PRID=1703201"],
  sinkingCar: ["NPR: Vehicle submersion safety", "https://www.vpm.org/npr-news/2024-03-26/what-to-do-if-your-vehicle-is-submerged-in-water/"],
  aircraft: ["Federal Aviation Administration: Passenger evacuation", "https://www.faa.gov/evacuations"],
  water: ["Cornwall Fire and Rescue Service: Water rescue safety", "https://www.cornwall.gov.uk/fire-and-rescue-service/keeping-safe/water-safety/beware-of-the-dangers-water-safety-advice/"],
  drowning: ["American Heart Association and American Academy of Pediatrics: Drowning resuscitation", "https://professional.heart.org/en/science-news/2024-aha-and-aap-focused-update-on-special-circumstances-resuscitation-following-drowning/top-things-to-know"],
  coastGuard: ["Indian Coast Guard: Search and rescue", "https://indiancoastguard.gov.in/search-and-rescue"],
  dive: ["Divers Alert Network: First aid for decompression sickness", "https://dan.org/health-medicine/health-resource/dive-medical-reference-books/decompression-sickness/treating-dcs/"],
  confined: ["OSHA: Confined-space safety and rescue standards", "https://www.osha.gov/confined-spaces/standards"],
  weather: ["India Meteorological Department: Weather warnings", "https://mausam.imd.gov.in/responsive/subDivisionWiseWarningGIS.php"],
  flood: ["Ready.gov: Floods", "https://www.ready.gov/floods"],
  hurricane: ["Ready.gov: Hurricanes and storm surge", "https://www.ready.gov/hurricanes"],
  tornado: ["Ready.gov: Tornadoes", "https://www.ready.gov/tornadoes"],
  lightning: ["National Weather Service: Lightning safety", "https://www.weather.gov/safety/lightning"],
  winter: ["Ready.gov: Winter weather", "https://www.ready.gov/winter-weather"],
  earthquake: ["Ready.gov: Earthquakes", "https://www.ready.gov/earthquakes"],
  tsunami: ["National Weather Service: What to do during a tsunami", "https://www.weather.gov/safety/tsunami-during"],
  landslide: ["Ready.gov: Landslides and debris flow", "https://www.ready.gov/landslides-debris-flow"],
  avalanche: ["NDMA: Avalanche safety", "https://ndma.gov.in/en/avalanche"],
  volcano: ["Ready.gov: Volcanoes", "https://www.ready.gov/volcanoes"],
  power: ["Ready.gov: Power outages and medical devices", "https://www.ready.gov/power-outages"],
  crowd: ["NDMA: Crowd safety precautions", "https://pib.gov.in/newsite/printrelease.aspx?relid=151549"],
  outbreak: ["NCDC: Integrated Disease Surveillance Programme", "https://ncdc.mohfw.gov.in/includes/About/CentresAndDivision/IDSP.php"],
  waterAdvisory: ["CDC: Drinking-water advisories", "https://www.cdc.gov/water-emergency/about/drinking-water-advisories-an-overview.html"],
  snake: ["Ministry of Health and Family Welfare: Snakebite first aid", "https://ncdc.mohfw.gov.in/uploads/pdf/Standard-Treatment-Guidelines-for-Management-of-Snake-Bite.pdf"],
  rabies: ["NCDC: Wound washing after animal bites", "https://ncdc.mohfw.gov.in/uploads/pdf/NCDC%20Wound%20Washing%20Infographic.pdf"],
  heat: ["St John Ambulance: Heat and dehydration first aid", "https://www.sja.org.uk/get-advice/heat-first-aid/"],
  cold: ["St John Ambulance: Hypothermia", "https://www.sja.org.uk/first-aid-advice/hypothermia/"],
  altitude: ["CDC: Altitude illness", "https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes"],
};

export function forCategory(category, defaultSymbol) {
  return (title, summary, notice, referenceIds, steps, symbol = defaultSymbol) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const sources = referenceIds.map((key) => {
      if (!Object.hasOwn(references, key)) {
        throw new Error(`Unknown guidance source "${key}" in ${title}`);
      }
      return references[key];
    });

    return {
      id, category, symbol, title, summary, notice, sources,
      steps: steps.map(([heading, detail], index) => ({
        id: `${id}-${index + 1}`,
        title: heading,
        ...(typeof detail === "string" ? { action: detail } : detail),
      })),
    };
  };
}
