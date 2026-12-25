const checked = "2026-12-01";

export const emergencyContact = {
  number: "112",
  title: "Emergency Response Support System",
  scope: "Nationwide, India",
  purpose: "Police, fire, rescue, and medical emergencies",
  authority: "Ministry of Home Affairs",
  source: "https://www.mha.gov.in/emergency-response-support-system-erss",
  checked,
};

const additionalContacts = [
  {
    number: "101",
    title: "Delhi Fire Service",
    scope: "Delhi only (coverage verified for this listing)",
    purpose: "Fire and rescue dispatch",
    authority: "Delhi Fire Service",
    source: "https://dfs.delhi.gov.in/dfs/general-information",
    categories: ["fire-smoke-explosions"],
  },
  {
    number: "102",
    title: "CATS ambulance",
    scope: "Delhi only (coverage verified for this listing)",
    purpose: "Ambulance service, including accident and maternity transport",
    authority: "Government of NCT of Delhi",
    source: "https://cats.delhi.gov.in/cats/programmes-schemes",
    categories: ["urgent-medical", "trauma-and-burns", "pregnancy-childbirth-newborns"],
  },
  {
    number: "181",
    title: "Women Helpline",
    scope: "India, except West Bengal",
    purpose: "Support and referrals for women affected by violence",
    authority: "Ministry of Women and Child Development",
    source: "https://www.wcd.gov.in/public/offerings/women--helpline--scheme",
    categories: ["assault-and-threats"],
  },
  {
    number: "1098",
    title: "Child Helpline",
    scope: "All 36 states and union territories, India",
    purpose: "Help and protection for children in difficult circumstances",
    authority: "Ministry of Women and Child Development",
    source: "https://www.wcd.gov.in/public/offerings/child-helpline-1098",
    categories: ["assault-and-threats", "mental-health-and-welfare"],
  },
  {
    number: "14416",
    title: "Tele-MANAS",
    scope: "Nationwide, India",
    purpose: "24-hour mental health counselling, not emergency dispatch",
    authority: "Ministry of Health and Family Welfare",
    source: "https://pib.gov.in/PressReleseDetailm.aspx?PRID=2321522&lang=1&reg=1",
    categories: ["mental-health-and-welfare"],
  },
  {
    number: "1800 116 117",
    title: "National Poisons Information Centre",
    scope: "India; operated by AIIMS New Delhi",
    purpose: "24-hour poisoning advice, not an ambulance service",
    authority: "AIIMS New Delhi",
    source: "https://www.aiims.edu/index.php/en/pharmacology_npic",
    categories: ["poisoning-and-hazardous-materials"],
  },
  {
    number: "1033",
    title: "National Highway Helpline",
    scope: "NHAI-managed national highways, not all roads",
    purpose: "Crash and breakdown assistance",
    authority: "Ministry of Road Transport and Highways",
    source: "https://pib.gov.in/PressReleasePage.aspx?PRID=2012662",
    categories: ["road-rail-and-aviation"],
  },
  {
    number: "139",
    title: "RailMadad",
    scope: "Indian Railways journeys",
    purpose: "Railway medical and security assistance",
    authority: "Ministry of Railways",
    source: "https://pib.gov.in/PressReleasePage.aspx?PRID=1703201",
    categories: ["road-rail-and-aviation"],
  },
  {
    number: "1554",
    title: "Indian Coast Guard search and rescue",
    scope: "At sea in the Andaman and Nicobar region (verified coverage)",
    purpose: "Maritime distress; not for inland water rescue",
    authority: "Indian Coast Guard",
    source: "https://indiancoastguard.gov.in/andaman-and-nicobar/contact-us",
    categories: ["water-and-maritime-rescue"],
  },
].map((contact) => ({ ...contact, checked }));

export function contactsFor(category) {
  return additionalContacts.filter(({ categories }) => categories.includes(category));
}
