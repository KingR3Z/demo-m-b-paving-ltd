export const client = {
  // Business Details
  name: "M B Paving Ltd",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Bournemouth.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "01202 901959",
  email: "",
  website: "",

  // Location
  address: "Bournemouth",
  city: "Bournemouth",
  county: "",
  postcode: "",
  basedIn: "Bournemouth",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "9",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Paula Greaves", rating: 5, text: "I had granite patio slabs fitted to perfection today by MB PAVING. The craftsmanship is outstanding and the lads were respectful, friendly, and helpful. They listened to my exact requirements and did a better job than I thought possible.  I would rec", date: "5 years ago" },
    { name: "Overcliffe Mansions", rating: 5, text: "Excellent team with a professional and committed way to work. They have done an amazing job for us at a fair price. 10 years guarantee in writing, liability insurance and quotation were submitted immediately when request completed the job in timely m", date: "5 years ago" },
    { name: "Emma Parker", rating: 5, text: "I recently had my patio replaced with resin bound paving. MB Paving have done a fantastic job. They were very professional and gave me some excellent advice. I couldn't be happier with my new patio and would certainly recommend them. ", date: "8 years ago" },
    { name: "James Spratt", rating: 5, text: "**** WARNING DO NOT USE THIS COMPANY *********  MB PAVING LTD have been taken to court for extremely poor and dangerous work. …  ", date: "Edited 8 years ago" },
    { name: "Arpad Miklos", rating: 5, text: "Mike and Ricky have just finished  block paving our driveway they have done a fantastic job very friendly team who tries very hard to make their customers happy their quotes are also beat all the other companies around Poole area.Thank you for doing", date: "6 years ago" },
    { name: "J Morgan", rating: 5, text: "Front Wall, Driveway and back Garden patio done for me by MB Paving. Delivered on time on budget and to a good standard. Would recommend these guys. Thanks ", date: "8 years ago" },
    { name: "james smith", rating: 5, text: "Very satisfied with the patio that was laid,the team were very friendly and helpful and obliging and we would use them again if we had any other projects. REC0MMENDED.  ", date: "5 years ago" },
    { name: "Emma Joyce", rating: 5, text: "Seems to be 2 companies operating here; as there are those who experience excellent service and those who don't. Be very careful you ask for the 10/10 team, because the alternative is disappointing. ", date: "6 years ago" },
    { name: "Vitor Pereira", rating: 5, text: "Back garden and Patio all finished in high quality. Very clear on pricing and availability. Polite and friendly throughout. Highly recommend. ", date: "8 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "M B Paving Ltd | Landscaper in Bournemouth",
    description: "Professional landscaper in Bournemouth. 5.0-star rated on Google. Call for a free quote.",
  },
};
