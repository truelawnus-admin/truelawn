export const business = {
  name: "True Lawn",
  fullName: "True Lawn Lawn Care and Landscape",
  tagline: "Lawn Care and Landscape",
  phone: "(205) 721-4917",
  phoneHref: "tel:+12057214917",
  smsHref: "sms:+12057214917",
  yearsInBusiness: 6,
  founded: new Date().getFullYear() - 6,
  minimumCharge: 70,
  hoursNote: "Open year-round",
  guarantee:
    "We guarantee to come back and fix anything you're unhappy with.",
  quoteOnly: true,
  baseCity: "Oak Grove, AL",
  serviceRadiusNote: "within about an hour of Oak Grove",
};

export const owners = [
  {
    name: "Owner Name",
    role: "Owner",
    email: "owner1@truelawn.us",
    phone: business.phone,
    phoneHref: business.phoneHref,
  },
  {
    name: "Owner Name",
    role: "Owner",
    email: "owner2@truelawn.us",
    phone: business.phone,
    phoneHref: business.phoneHref,
  },
] as const;

export const services = [
  {
    slug: "lawn-maintenance",
    name: "Lawn Maintenance",
    shortDescription:
      "Weekly or bi-weekly mowing, edging, and trimming to keep your lawn looking sharp all season.",
    description:
      "Consistent, on-schedule mowing with clean edging and trimming around beds, fences, and walkways, available weekly or bi-weekly. We adjust cutting height and frequency to the season so your lawn stays healthy, not just short.",
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    shortDescription:
      "Bed care, mulching, and pruning to keep your landscape looking sharp.",
    description:
      "Bed cultivation, fresh mulch, and pruning/shaping of shrubs and perennials to keep your landscape as sharp as your lawn.",
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    shortDescription:
      "Driveways, sidewalks, siding, decks, and fences cleaned like new.",
    description:
      "Professional pressure washing for driveways, walkways, siding, decks, fences, and other exterior surfaces. We use the right pressure and technique for each surface so it gets clean without damage.",
  },
  {
    slug: "junk-removal",
    name: "Junk Removal",
    shortDescription:
      "Yard debris, old furniture, and other junk hauled away.",
    description:
      "Yard waste, old furniture, and general junk removed and hauled off so your property stays clear and in pristine condition.",
  },
  {
    slug: "gutter-cleaning",
    name: "Gutter Cleaning",
    shortDescription:
      "Spring and fall gutter cleaning to keep water flowing away from your home.",
    description:
      "Seasonal gutter cleaning (spring and fall) to clear leaves and debris so water drains properly away from your roof and foundation.",
  },
  {
    slug: "seasonal-cleanup",
    name: "Spring & Fall Cleanup",
    shortDescription:
      "Power raking, bed clean-up, and debris removal between seasons.",
    description:
      "Full spring and fall cleanups including power raking, turf and bed clean-up, cutting back perennials, pruning, and off-site debris disposal.",
  },
] as const;

export const serviceAreas = [
  "Birmingham",
  "Hueytown",
  "Oak Grove",
  "Pleasant Grove",
  "McCalla",
  "Hoover",
  "Mountain Brook",
  "Bessemer",
  "Forestdale",
  "Adamsville",
  "Mulga",
  "Jefferson County",
] as const;

export function slugifyCity(city: string) {
  return city.toLowerCase().replace(/\s+/g, "-");
}
