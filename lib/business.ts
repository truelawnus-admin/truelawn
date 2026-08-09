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
    "If you're ever unsatisfied with a job, we'll come back and make it right at no additional charge.",
  quoteOnly: true,
  baseCity: "Oak Grove, AL",
  serviceRadiusNote: "within about an hour of Oak Grove",
};

export const owners = [
  {
    name: "Ethan",
    role: "Owner",
    email: "TrueLawnofficial@gmail.com",
    phone: business.phone,
    phoneHref: business.phoneHref,
    photo: "/team/ethan.jpg",
  },
] as const;

export const galleryImages = [
  {
    src: "/gallery/work-1.jpg",
    alt: "Freshly mowed and edged lawn at a brick home in Jefferson County, AL",
  },
  {
    src: "/gallery/work-2.jpg",
    alt: "Mowed lawn maintained by True Lawn at a two-story home in the Birmingham, AL area",
  },
  {
    src: "/gallery/work-3.jpg",
    alt: "Manicured lawn edging along the driveway of a brick ranch home",
  },
] as const;

export const services = [
  {
    slug: "lawn-maintenance",
    name: "Lawn Maintenance",
    shortDescription:
      "Weekly and bi-weekly mowing, edging, and trimming that keep your lawn healthy and looking its best all season.",
    description:
      "Our lawn maintenance service covers precise mowing, clean edging along driveways and walkways, and detailed trimming around fences and beds your mower can't reach. We adjust cutting height and frequency with the seasons, so your grass stays healthy, not just short. Available on a weekly or bi-weekly schedule.",
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    shortDescription:
      "Bed maintenance, fresh mulch, and pruning that keep your landscape as sharp as your lawn.",
    description:
      "From seasonal mulching to shaping shrubs and perennials, our landscaping service keeps your beds clean, healthy, and looking their best throughout the year.",
  },
  {
    slug: "hardscaping",
    name: "Hardscaping",
    shortDescription:
      "Patios, walkways, retaining walls, and flower beds built to last.",
    description:
      "We design and build hardscape features that add lasting function and value to your property, including paver patios, walkways, retaining walls, and custom flower bed construction.",
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    shortDescription:
      "Driveways, siding, decks, and fences cleaned safely and thoroughly.",
    description:
      "Our pressure washing service restores driveways, walkways, siding, decks, and fences using the right pressure and technique for each surface, so you get a deep clean without damage.",
  },
  {
    slug: "junk-removal",
    name: "Junk Removal",
    shortDescription:
      "Yard debris, old furniture, and unwanted items hauled away quickly.",
    description:
      "We remove yard waste, old furniture, and general junk so your property stays clean, safe, and in pristine condition.",
  },
  {
    slug: "gutter-cleaning",
    name: "Gutter Cleaning",
    shortDescription:
      "Seasonal gutter cleaning that protects your roof and foundation.",
    description:
      "Clogged gutters can lead to costly water damage. Our spring and fall gutter cleaning clears out leaves and debris so water drains properly away from your roof and foundation.",
  },
  {
    slug: "seasonal-cleanup",
    name: "Spring & Fall Cleanup",
    shortDescription:
      "Comprehensive seasonal cleanup that prepares your yard for the months ahead.",
    description:
      "Our spring and fall cleanups include power raking, bed clean-up, cutting back perennials, pruning, and complete debris removal, leaving your property ready for the new season.",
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
  "Alabaster",
  "Maylene",
  "Concord",
  "Sylvan Springs",
  "Jasper",
  "Dora",
  "West Jefferson",
  "Adger",
  "Helena",
  "Pelham",
  "Homewood",
  "Vestavia Hills",
  "Calera",
] as const;

export function slugifyCity(city: string) {
  return city.toLowerCase().replace(/\s+/g, "-");
}
