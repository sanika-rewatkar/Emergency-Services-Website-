const boards = {
  "Cardiac arrest": [
    ["call-aed", "Call 112 and send someone for an AED."],
    ["cpr", "Adult CPR: press in the centre of the chest at 100 to 120 per minute."],
    ["aed", "Switch on the AED and follow its prompts."],
  ],
  "Suspected heart attack": [
    ["call-112", "Call 112 for an ambulance. Report when symptoms began."],
    ["seated", "Rest and monitor breathing while help is coming."],
  ],
  "Suspected stroke": [
    ["stroke", "Sudden face, arm, or speech changes: call 112."],
    ["time", "Report when the person was last known to be well."],
  ],
  "Difficulty breathing": [
    ["call-112", "Call 112 for severe or worsening breathing trouble."],
    ["seated", "Let the person sit upright if it helps."],
  ],
  "Choking": [
    ["cough", "Encourage a strong cough. Call for help if breathing is blocked."],
    ["choking", "Choose age-appropriate first aid. Never use abdominal thrusts on a baby."],
    ["cpr", "If the person becomes unresponsive, start CPR as directed."],
  ],
  "Severe asthma attack": [
    ["seated-call", "Sit upright and call 112 if breathing is severely difficult."],
    ["inhaler", "Help them use their prescribed reliever and follow their plan."],
  ],
  "Severe allergic reaction": [
    ["adrenaline", "Use their adrenaline auto-injector and call 112."],
    ["rest", "Do not let them stand or walk. Monitor breathing."],
  ],
  "Seizure": [
    ["head-care", "Make room, cushion the head, and note the start time."],
    ["call-112", "Call 112 for a first, prolonged, or complicated seizure."],
  ],
  "Unconscious person": [
    ["check-breathing", "Check normal breathing and call 112."],
    ["side", "If breathing, protect the airway and avoid unnecessary movement."],
  ],
  "Sudden confusion": [
    ["time", "Call 112 and report when the change began."],
    ["support", "Give space, speak calmly, and watch breathing."],
  ],
  "Diabetic emergency": [
    ["drink", "For suspected low blood sugar, give fast sugar only if they can swallow."],
    ["call-112", "Call 112 for severe symptoms or no improvement."],
  ],
  "Severe infection": [
    ["call-112", "Call 112 if suspected infection rapidly worsens."],
    ["check-breathing", "Watch for changes and report signs of severe illness."],
  ],
  "Uncontrolled bleeding": [
    ["pressure", "Press firmly and continuously and have someone call 112."],
    ["call-112", "If pressure fails, follow the dispatcher about the next step."],
  ],
  "Fall from height": [
    ["report", "Call 112 and report where the person landed."],
    ["still", "Keep them still and monitor breathing."],
  ],
  "Head injury": [
    ["call-112", "Call 112 for serious signs after a blow to the head."],
    ["check-breathing", "Monitor breathing and alertness."],
  ],
  "Suspected spinal injury": [
    ["still", "Call 112 and avoid unnecessary movement."],
    ["check-breathing", "Prioritise breathing while keeping the person still."],
  ],
  "Serious fracture": [
    ["limb-support", "Support the limb in the position you found it."],
    ["medical-help", "Get urgent care for a serious fracture."],
  ],
  "Crush injury": [
    ["report", "Tell 112 what is trapping the person."],
    ["stand-back", "Help only from safety. Do not shift unstable loads."],
  ],
  "Amputation": [
    ["pressure", "Control bleeding while someone calls 112."],
    ["bag-cool", "Seal the wrapped part in a bag and cool the bag, not the tissue directly."],
  ],
  "Severe burn": [
    ["leave", "Stop heat exposure and report severe burns or smoke exposure."],
    ["rinse-skin", "Cool the burn under cool running water for about 20 minutes."],
    ["dressing", "Cover the cooled burn loosely. Watch breathing."],
  ],
  "Scald": [
    ["rinse-skin", "Cool the affected skin under running water for about 20 minutes."],
    ["medical-help", "Get urgent help for a severe scald."],
  ],
  "Electrical injury": [
    ["switch", "Only use a safe switch. Do not touch the live source or person."],
    ["check-breathing", "Check breathing once the power hazard has been cleared."],
  ],
  "Eye injury": [
    ["eye-choice", "Rinse a splash. Do not rinse or press on a penetrating injury."],
    ["medical-help", "Get urgent care for a serious eye injury."],
  ],
  "Penetrating injury": [
    ["report", "Call 112 and describe the injury and breathing."],
    ["around-wound", "Press around an embedded object, not on it."],
  ],
  "Heavy bleeding during pregnancy": [
    ["call-112", "Call 112 and report the stage of pregnancy."],
    ["rest", "Rest, keep warm, and monitor breathing."],
  ],
  "Pregnancy-related seizure": [
    ["call-112", "Tell 112 about the pregnancy or recent delivery."],
    ["head-care", "Protect the head and keep the airway clear."],
  ],
  "Imminent delivery": [
    ["call-112", "Call 112 on speaker and gather clean, dry towels."],
    ["newborn-warm", "If the baby is breathing, dry and keep them warm."],
  ],
  "Childbirth complications": [
    ["report", "Report the stage of labour and any heavy bleeding."],
    ["call-112", "Describe changes and follow the dispatcher's instructions."],
  ],
  "Heavy bleeding after delivery": [
    ["time", "Call 112 and report when the birth happened."],
    ["rest", "Keep the parent warm and have someone look after the baby."],
  ],
  "Newborn not breathing": [
    ["call-infant", "Tell 112 the baby was just born and is not breathing normally."],
    ["newborn-warm", "Follow newborn-specific instructions. Keep the face uncovered."],
  ],
  "Unresponsive infant": [
    ["call-infant", "Call 112 and check for normal breathing."],
    ["call-infant", "Follow the dispatcher's infant CPR instructions if needed."],
  ],

  "High-rise fire": [
    ["stairs", "Use a clear stairwell. Do not pass through heavy smoke."],
    ["report", "Give 112 the building, floor, and room."],
  ],
  "Kitchen fire": [
    ["pan-lid", "Cover a small contained pan fire if safe. Never use water."],
    ["leave", "If fire or smoke spreads, get outside and call 112."],
  ],
  "Electrical fire": [
    ["switch", "Leave unless a safe breaker is accessible away from the fire."],
    ["call-112", "Call 112 from outside and describe the equipment."],
  ],
  "Vehicle fire": [
    ["leave", "Get everyone away from the vehicle and traffic."],
    ["report", "Call 112 with the road, direction, and trapped people."],
  ],
  "EV battery fire": [
    ["leave", "Get out and keep clear of the smoke."],
    ["report", "Tell 112 the vehicle is electric and whether anyone is trapped."],
  ],
  "Industrial fire": [
    ["leave", "Follow site alarms and use a clear marked route."],
    ["report", "Give 112 the site entrance and any known hazards."],
  ],
  "Wildfire": [
    ["leave", "Leave early on an official evacuation route."],
    ["report", "Call 112 if routes are blocked or people are trapped."],
  ],
  "Underground fire": [
    ["stairs", "Follow clear marked exits away from underground smoke."],
    ["report", "Call 112 with the entrance and underground level."],
  ],
  "Smoke of unknown origin": [
    ["leave", "Use a clear exit. Do not search through smoke."],
    ["report", "Report exactly where you saw smoke."],
  ],
  "Explosion": [
    ["leave", "Move away from smoke, debris, and damaged buildings."],
    ["report", "Call 112 and report remaining hazards and injuries."],
  ],
  "People trapped by fire": [
    ["report", "Tell 112 the exact location of the trapped person."],
    ["signal", "If trapped, signal from safety. If outside, never go back in."],
  ],

  "Physical assault": [
    ["leave", "Get to safety before calling 112."],
    ["pressure", "Once safe, check breathing and control serious bleeding."],
  ],
  "Stabbing": [
    ["leave", "Get clear of the threat and call for police and medical help."],
    ["around-wound", "Press around an embedded object, not on it."],
  ],
  "Shooting": [
    ["hide", "Leave if safe. Otherwise get out of sight and call when safe."],
    ["pressure", "Give bleeding first aid only after the scene is safe."],
  ],
  "Armed threat": [
    ["hide", "Use a safe exit or get out of sight."],
    ["call-112", "Call 112 from safety and report what you saw."],
  ],
  "Active attacker": [
    ["hide", "Get away if safe. Otherwise hide and silence your phone."],
    ["call-112", "Call 112 when safe. Do not re-enter."],
  ],
  "Domestic violence in progress": [
    ["private-call", "Use a safe place and call 112 for immediate danger."],
    ["support", "Offer private support and do not reveal a safe location."],
  ],
  "Sexual assault": [
    ["medical-help", "Find safety and offer prompt medical care."],
    ["support", "Listen and offer choices without pressuring the person."],
  ],
  "Abduction": [
    ["call-112", "Call 112 immediately from safety."],
    ["report", "Report what you observed without following anyone."],
  ],
  "Hostage incident": [
    ["leave", "Move away before calling 112."],
    ["stand-back", "Keep clear for police and follow instructions."],
  ],
  "Break-in in progress": [
    ["hide", "Leave by a safe route or get somewhere secure."],
    ["call-112", "Give 112 the address and who may be inside."],
  ],
  "Bomb threat": [
    ["leave", "Move to safety and alert authorities."],
    ["report", "Keep the threat information for police. Do not investigate."],
  ],
  "Suspicious package": [
    ["stand-back", "Keep well away. Do not touch or move the item."],
    ["report", "Give 112 the exact location from a safe distance."],
  ],

  "Suicide attempt": [
    ["call-112", "Call 112 and describe any injuries or ingestion."],
    ["support", "Stay with the person if safe and follow the dispatcher."],
  ],
  "Imminent self-harm": [
    ["call-112", "Call 112 when someone cannot stay safe."],
    ["support", "Stay connected and listen calmly until help comes."],
  ],
  "Person in acute distress who cannot stay safe": [
    ["support", "Give space and speak calmly."],
    ["call-112", "Call 112 for immediate danger or a possible medical cause."],
  ],
  "Missing child": [
    ["call-112", "Report a missing child immediately."],
    ["report", "Give police the last known place, time, and description."],
  ],
  "Missing vulnerable adult": [
    ["call-112", "Report a missing adult at risk promptly."],
    ["report", "Give police last-seen details and essential support needs."],
  ],
  "Suspected abuse or neglect with immediate danger": [
    ["private-call", "Call 112 from safety and report the immediate danger."],
    ["support", "Help privately once safe and follow responders' directions."],
  ],
  "Urgent welfare check": [
    ["report", "Report the address, last contact, and specific signs of danger."],
    ["contact", "Try safe contact without delaying emergency help."],
  ],

  "Suspected overdose": [
    ["check-breathing", "Call 112 and check breathing. Start CPR if needed."],
    ["naloxone", "If available for suspected opioid overdose, follow the naloxone instructions."],
  ],
  "Accidental poisoning": [
    ["poison-call", "Get poison advice immediately. Call 112 for severe symptoms."],
    ["report", "Give the product, time, and amount if known."],
  ],
  "Carbon monoxide exposure": [
    ["leave", "Get to fresh air. Do not go back inside."],
    ["call-112", "Call 112 from outside and report the people exposed."],
  ],
  "Gas leak": [
    ["leave", "Leave immediately. Do not operate switches or use a phone nearby."],
    ["call-112", "Call only once well away from the leak."],
  ],
  "Chemical spill": [
    ["leave", "Move away without crossing the spill or fumes."],
    ["report", "Report the spill from safety. Do not approach to identify it."],
  ],
  "Chemical burns": [
    ["rinse-skin", "Remove exposure safely and rinse with running water."],
    ["rinse-call", "Keep rinsing while someone calls 112."],
  ],
  "Chemical eye exposure": [
    ["rinse-eye", "Rinse immediately. Keep runoff away from the other eye."],
    ["rinse-call", "Get urgent help without interrupting rinsing."],
  ],
  "Toxic fumes": [
    ["leave", "Move to fresh air without crossing the plume."],
    ["call-112", "Call from safety. Do not re-enter for a rescue."],
  ],
  "Hazardous cargo leak": [
    ["stand-back", "Stay away from the leak and moving traffic."],
    ["report", "Tell 112 the road and any markings already visible from safety."],
  ],

  "Car or motorcycle crash": [
    ["report", "Get clear of traffic and give 112 the road and direction."],
    ["check-breathing", "Approach only from safety and check breathing."],
  ],
  "Pedestrian or cyclist struck": [
    ["report", "Call 112 and say whether the person is still in the road."],
    ["still", "Do not ask them to stand. Check breathing once safe."],
  ],
  "Bus crash": [
    ["leave", "Use a safe exit and report how many people may be affected."],
    ["stand-back", "Move survivors away from traffic and the unstable bus."],
  ],
  "Multivehicle pileup": [
    ["report", "Report the direction, blocked lanes, and people affected."],
    ["medical-help", "Give first aid in a safe area, away from moving vehicles."],
  ],
  "Overturned vehicle": [
    ["report", "Call for rescue and report anyone trapped."],
    ["stand-back", "Keep clear if the vehicle could shift."],
  ],
  "Person trapped in a vehicle": [
    ["report", "Tell 112 how the person is trapped and describe the hazards."],
    ["still", "Reassure the person and do not pull them out unnecessarily."],
  ],
  "Vehicle in water": [
    ["window-escape", "Unbuckle, open a side window, and get out promptly."],
    ["report", "Witnesses: call water rescue from stable ground."],
  ],
  "Train collision": [
    ["report", "Report the nearest station, crossing, or landmark."],
    ["stand-back", "Follow crew directions and keep off the tracks."],
  ],
  "Derailment": [
    ["report", "Tell 112 the nearest station and any trapped people."],
    ["leave", "Use a safe exit only as directed and avoid damaged equipment."],
  ],
  "Aircraft crash": [
    ["aircraft-exit", "Follow the crew; leave your bags and move well clear."],
    ["report", "From safety, give 112 the crash location and any fires."],
  ],
  "Emergency landing": [
    ["seatbelt", "Keep your seat belt fastened and follow the crew's briefing."],
    ["aircraft-exit", "Use the nearest safe exit only when instructed."],
  ],

  "Drowning": [
    ["throw-float", "Call for help. Reach or throw from stable ground."],
    ["cpr", "Once safely out, start CPR if not breathing normally."],
  ],
  "Missing swimmer": [
    ["report", "Give rescue the last-seen point and time."],
    ["lookout", "Keep watching and point out the location from safety."],
  ],
  "Swift-water rescue": [
    ["report", "Call 112 from stable ground and report the current."],
    ["throw-float", "Throw flotation without entering the water."],
  ],
  "Ice rescue": [
    ["throw-float", "Call 112 and throw flotation from solid ground."],
    ["warm", "After a safe rescue, protect breathing and warmth."],
  ],
  "Capsized boat": [
    ["flotation", "Put on a life jacket or hold safe flotation."],
    ["report", "Tell rescue the number aboard and last known position."],
  ],
  "Person overboard": [
    ["throw-float", "Shout, throw flotation, and keep pointing at the person."],
    ["report", "Report the position and time to maritime rescue."],
  ],
  "Vessel sinking": [
    ["flotation", "Alert crew, put on a life jacket, and follow directions."],
    ["report", "Report the vessel's position and number aboard."],
  ],
  "Diver in distress": [
    ["report", "Give rescue the diver's last known position and dive details."],
    ["medical-help", "Get urgent medical care for symptoms after surfacing."],
  ],

  "Missing hiker": [
    ["report", "Give rescue the route and last known coordinates."],
    ["signal", "If lost, signal from a safe, findable location."],
  ],
  "Stranded climber": [
    ["report", "Report the route, position, and immediate hazards."],
    ["signal", "Stay secured, avoid unnecessary movement, and signal."],
  ],
  "Cave or mine rescue": [
    ["report", "Tell rescue the entrance and the last known level."],
    ["stand-back", "Keep others out of the underground hazard."],
  ],
  "Trench collapse": [
    ["report", "Call specialist rescue and state how many are trapped."],
    ["stand-back", "Stay away from the edge and keep vehicles back."],
  ],
  "Confined-space rescue": [
    ["report", "Call 112 from outside and report possible unsafe air."],
    ["stand-back", "Keep others out until trained rescuers arrive."],
  ],
  "Machinery entrapment": [
    ["switch", "Use a known emergency stop only if safely reachable."],
    ["report", "Report the entrapment and any stored energy or electrical hazard."],
  ],
  "Elevator entrapment with immediate danger": [
    ["contact", "Use the intercom or phone to report the lift and danger."],
    ["signal", "Stay inside and wait for trained rescue."],
  ],
  "Person trapped under debris": [
    ["report", "Call rescue and give the last known spot."],
    ["signal", "If trapped, text or tap without disturbing debris."],
  ],

  "Flash flood": [
    ["higher-ground", "Move to higher ground immediately. Never cross floodwater."],
    ["report", "Call rescue if trapped and report rising water."],
  ],
  "River flood": [
    ["higher-ground", "Move to higher ground before routes are cut off."],
    ["report", "Give rescue safe access points and anyone cut off."],
  ],
  "Storm surge": [
    ["higher-ground", "Leave the surge zone early for higher ground or inland."],
    ["stand-back", "Stay out of flooded areas and wait for the all-clear."],
  ],
  "Cyclone or hurricane": [
    ["leave", "Follow official evacuation and weather alerts."],
    ["low-room", "Shelter inside away from windows. Move higher if water rises."],
  ],
  "Tornado": [
    ["low-room", "Use the lowest safe interior room in a sturdy building."],
    ["head-cover", "Protect your head and wait for official clearance."],
  ],
  "Severe thunderstorm": [
    ["shelter", "Get into a sturdy building or enclosed hard-topped vehicle."],
    ["stand-back", "Wait for safe conditions and avoid floodwater and wires."],
  ],
  "Lightning strike": [
    ["shelter", "Avoid continuing lightning and call 112."],
    ["check-breathing", "When safe, check breathing and give CPR if needed."],
  ],
  "Blizzard": [
    ["shelter", "Stay sheltered and report the location if stranded."],
    ["warm", "Watch for cold illness and insulate the person."],
  ],
  "Ice storm": [
    ["shelter", "Stay indoors and avoid unnecessary travel."],
    ["report", "Report broken wires and any immediate danger."],
  ],
  "Extreme heat or cold": [
    ["shelter", "Find a cooler or warmer shelter and follow advisories."],
    ["temperature-care", "Call for serious symptoms. Cool in heat; insulate in cold."],
  ],
  "Earthquake": [
    ["drop-cover", "Drop, cover, and hold on until shaking stops."],
    ["stand-back", "Afterward stay clear of wires and damaged structures."],
  ],
  "Tsunami": [
    ["higher-ground", "Move inland or to high ground as soon as safe."],
    ["stand-back", "Stay out of the hazard zone until the all-clear."],
  ],
  "Landslide": [
    ["leave", "Get away from the path if you can safely."],
    ["report", "Report the last known locations from stable ground."],
  ],
  "Avalanche": [
    ["leave", "Get clear of the avalanche path if safe to move."],
    ["report", "Give mountain rescue the coordinates and last-seen point."],
  ],
  "Volcanic eruption": [
    ["leave", "Follow official routes and avoid valleys in the hazard zone."],
    ["shelter", "Close doors and windows if told to shelter from ash."],
  ],
  "Sinkhole": [
    ["stand-back", "Move onto stable ground, away from the rim."],
    ["report", "Report the exact location and any damaged utilities."],
  ],

  "Building collapse": [
    ["report", "Call 112 from safety and report the last locations of occupants."],
    ["stand-back", "Keep others away from unstable rubble."],
  ],
  "Bridge collapse": [
    ["report", "Report the bridge and the last known locations in the water."],
    ["stand-back", "Keep away from the edge, water, and traffic."],
  ],
  "Dam or levee failure": [
    ["higher-ground", "Get to higher ground immediately."],
    ["report", "Tell 112 who is trapped and where rescue can approach safely."],
  ],
  "Downed live power line": [
    ["stand-back", "Stay far back. Do not touch the line or what it touches."],
    ["stay-vehicle", "If a line contacts your car, stay inside and call unless in immediate danger."],
  ],
  "Water-main break creating a hazard": [
    ["report", "Keep clear and report the break and electrical hazards."],
    ["safe-water", "Follow road closures and official water advisories."],
  ],
  "Power outage affecting life-support equipment": [
    ["backup", "Use the backup power in the person's medical plan."],
    ["call-112", "Call 112 before essential support runs out."],
  ],
  "Hospital systems failure": [
    ["medical-help", "Tell hospital staff about the device, location, and patient."],
    ["support", "Follow staff directions and do not move a patient on your own."],
  ],
  "Emergency communications outage": [
    ["contact", "Try another phone or an officially announced channel."],
    ["medical-help", "Reach staffed help in person only if safe to travel."],
  ],

  "Crowd crush": [
    ["crowd", "Stay upright and move with the flow toward a less crowded edge."],
    ["head-cover", "If you fall and cannot get up, curl up and protect your head."],
  ],
  "Crowd surge": [
    ["leave", "Leave early using a less crowded route."],
    ["crowd", "Keep to your feet and move with the flow toward open space."],
  ],
  "Stadium evacuation": [
    ["leave", "Use a clear exit. Follow staff and do not push."],
    ["stand-back", "Move clear and leave access for emergency crews."],
  ],
  "Temporary structure collapse": [
    ["report", "Call 112 and report the exact spot and trapped people."],
    ["stand-back", "Keep clear of unstable pieces and wires."],
  ],
  "Multiple people injured": [
    ["report", "Tell 112 the approximate number of injured people and hazards."],
    ["pressure", "In a safe area, treat severe bleeding and follow the dispatcher."],
  ],
  "Multiple people exposed to a hazard": [
    ["leave", "Move away and report the number of people exposed."],
    ["stand-back", "Keep others away and follow specialist exposure instructions."],
  ],

  "Suspected disease outbreak": [
    ["contact", "Report an unusual illness cluster to local public health."],
    ["medical-help", "Follow public-health advice and get urgent care for severe symptoms."],
  ],
  "Foodborne illness cluster": [
    ["food-stop", "Stop serving the food and report the timing of illness."],
    ["medical-help", "Get medical help for serious or worsening symptoms."],
  ],
  "Contaminated drinking water": [
    ["safe-water", "Follow the official advisory. Use safe bottled water as directed."],
    ["contact", "Report illness to the appropriate authority and watch for the all-clear."],
  ],
  "Sewage contamination posing an immediate health risk": [
    ["stand-back", "Keep others away and report the location."],
    ["safe-water", "Follow cleanup instructions and use safe water."],
  ],

  "Animal attack": [
    ["pressure", "Get to safety and control serious bleeding."],
    ["wash", "Wash possible rabies exposures promptly and seek urgent care."],
  ],
  "Venomous bite or sting": [
    ["limb-support", "For suspected snakebite, keep the limb still and call 112."],
    ["adrenaline", "For a severe allergic reaction to a sting, use their auto-injector and call."],
  ],
  "Dangerous animal on a roadway": [
    ["stand-back", "Keep away from the animal and out of traffic."],
    ["report", "Report the location and direction from safety."],
  ],
  "Heatstroke": [
    ["cool", "Call 112 and cool with shade, water on the skin, and fanning."],
    ["check-breathing", "Keep cooling and watch breathing until help arrives."],
  ],
  "Hypothermia": [
    ["warm", "Shelter and insulate the person with dry layers."],
    ["report", "Tell 112 about drowsiness, confusion, or abnormal breathing."],
  ],
  "Severe dehydration": [
    ["drink", "Offer oral rehydration in small sips only when they can swallow."],
    ["medical-help", "Seek urgent care if getting worse or unable to keep fluids down."],
  ],
  "Altitude illness": [
    ["stop-ascent", "Stop ascending. Descend if symptoms worsen."],
    ["descend", "Call rescue and arrange a safe assisted descent for severe symptoms."],
  ],

  "Unknown emergency": [
    ["call-112", "Get to safety, call 112, and give the location first."],
    ["stand-back", "Keep others away from danger and follow the dispatcher."],
  ],
  "Person down with unknown cause": [
    ["check-breathing", "Check scene safety, call 112, and check breathing."],
    ["cpr", "Start CPR if unresponsive and not breathing normally."],
  ],
  "Unconfirmed hazard": [
    ["stand-back", "Warn others from a safe distance without investigating."],
    ["call-112", "Call 112 for immediate danger and report what you observed."],
  ],
  "Other immediate threat": [
    ["call-112", "Report the exact location and who is in danger."],
    ["stand-back", "Keep away from the hazard and stay reachable."],
  ],
};

export function withIllustratedDemos(incidents) {
  const unused = new Set(Object.keys(boards));
  const illustrated = incidents.map((incident) => {
    const board = boards[incident.title];
    if (!unused.delete(incident.title) || board.length !== incident.steps.length) {
      throw new Error(`Missing or incomplete demo storyboard for ${incident.title}`);
    }

    return {
      ...incident,
      steps: incident.steps.map((step, index) => {
        const [scene, caption] = board[index];
        return { ...step, demo: { scene, caption, alt: `Illustrated action: ${caption}`, seconds: 5 } };
      }),
    };
  });
  if (unused.size) {
    throw new Error(`Unmatched demo storyboards: ${[...unused].join(", ")}`);
  }
  return illustrated;
}
