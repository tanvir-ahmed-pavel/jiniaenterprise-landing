import type { FaqItem } from "@/lib/seo/types";

export type FleetType = {
  slug: string;
  /** Which cars of the live fleet belong here, by name. */
  match: RegExp;
  /** Short name for links and lists. */
  label: string;
  /** Page headline, ends in a full stop. */
  heading: string;
  metaTitle: string;
  /** Under 110 characters: the live "from" rate is added to it. */
  metaDescription: string;
  lede: string;
  /** The answer in plain words. The live rates are added after it. */
  answer: string;
  /** How the price question reads for this type, e.g. "a microbus". */
  priceNoun: string;
  suits: string[];
  notFor: string;
  luggage: string;
  goodToKnow: Array<{ heading: string; body: string }>;
  faqs: FaqItem[];
  related: Array<{ href: string; label: string }>;
};

/**
 * One page per kind of car people search for. The cars, seats and prices on each page come from the live fleet, so a
 * page never lists a car the office has taken down. Add a type only when the fleet has a car for it.
 */
export const fleetTypes: FleetType[] = [
  {
    slug: "sedan",
    match: /premio|allion|axio|corolla(?!\s*cross)/i,
    label: "Sedan",
    heading: "Sedan rental in Dhaka.",
    metaTitle: "Sedan Rental in Dhaka: Premio, Allion, Axio with Driver",
    metaDescription: "Rent a Toyota Premio, Allion, Axio or Corolla in Dhaka with a driver, by the day or month.",
    lede: "Premio, Allion, Axio and Corolla, each with a driver. The simplest car for one to four people in the city.",
    answer:
      "A sedan is the lowest-cost way to rent a car in Dhaka with a driver. It carries up to four passengers with light bags and suits meetings, errands, airport runs and a daily office commute.",
    priceNoun: "a sedan",
    suits: ["Office days with several stops", "One to three people going to or from the airport", "A monthly car for one manager or a family", "Day trips close to Dhaka"],
    notFor: "Four adults with large suitcases, or a long highway day with five people in the car. A Noah gives everyone more room for a small difference in price.",
    luggage: "Plan on two large suitcases in the boot. Several of our sedans run on CNG, and the gas cylinder takes part of the boot space, so tell us your bags when you book.",
    goodToKnow: [
      {
        heading: "Which sedan to choose",
        body: "The Premio and Allion are the roomier pair and the usual choice for guests and senior staff. The Axio is smaller and easy to park, which helps in Old Dhaka and Dhanmondi. The older X-Corolla and G-Corolla cost the least and do the same city work.",
      },
    ],
    faqs: [
      { question: "How many people fit in a rented sedan?", answer: "Up to four passengers and the driver. Three is more comfortable for a full day or a long drive." },
      { question: "Can I ask for a Premio or an Allion by name?", answer: "Yes. Choose the car on its page or name it in your message. We confirm whether that model is free on your date before you agree to anything." },
    ],
    related: [
      { href: "/monthly-car-rental", label: "Rent a sedan by the month" },
      { href: "/compare/sedan-vs-suv", label: "Sedan or SUV?" },
    ],
  },
  {
    slug: "noah",
    match: /noah/i,
    label: "Noah (7 seats)",
    heading: "Noah rental in Dhaka.",
    metaTitle: "Noah Rent in Dhaka: 7-Seat Toyota with Driver",
    metaDescription: "Rent a 7-seat Toyota Noah in Dhaka with a driver for family trips, the airport or a tour.",
    lede: "A seven-seat family car with sliding doors and a driver, for the city, the airport and the highway.",
    answer:
      "A Toyota Noah carries up to six passengers and the driver. It is the car most families ask for: wide sliding doors, three rows, and room for bags when the back row is not full.",
    priceNoun: "a Noah",
    suits: ["A family of four to six", "Airport pickups with suitcases", "Sylhet, Sreemangal and Cox’s Bazar trips", "Parents or children who find sliding doors easier"],
    notFor: "Six people who each bring a large suitcase. Take a Hiace or a Hyundai H1 for that.",
    luggage: "With all three rows in use there is space for small bags only. With four or five passengers, the back row can make room for suitcases.",
    goodToKnow: [
      {
        heading: "Noah, Hiace or H1?",
        body: "Take the Noah for up to six people who want a car-like ride. From seven people, or with a lot of luggage, a Hiace or Hyundai H1 is the better fit, and one vehicle is easier than two.",
      },
    ],
    faqs: [
      { question: "How many people fit in a Noah?", answer: "Six passengers and the driver. For a long trip, five passengers with bags is more comfortable." },
      { question: "Can I take a Noah to Cox’s Bazar or Sylhet?", answer: "Yes, with the same driver for the whole trip. Tell us the dates, the number of nights and your bags, and the quote covers the full journey." },
    ],
    related: [
      { href: "/compare/noah-vs-hiace", label: "Noah or Hiace?" },
      { href: "/routes/dhaka-to-coxs-bazar", label: "Dhaka to Cox’s Bazar" },
      { href: "/routes/dhaka-to-sylhet", label: "Dhaka to Sylhet" },
    ],
  },
  {
    slug: "suv",
    match: /prado|x-?trail|corolla\s*cross/i,
    label: "SUV",
    heading: "SUV rental in Dhaka.",
    metaTitle: "SUV Rental in Dhaka: Prado, X-Trail with Driver",
    metaDescription: "Rent a Land Cruiser Prado, X-Trail or Corolla Cross in Dhaka with a driver.",
    lede: "Land Cruiser Prado, Nissan X-Trail and Corolla Cross, with a driver, for guests, long highways and rough last miles.",
    answer:
      "Our SUVs come with a driver and suit senior guests, project visits and long highway days. The Prado is the usual choice for embassies and directors; the X-Trail does similar work for less.",
    priceNoun: "an SUV",
    suits: ["Directors, diplomats and visiting guests", "Project and field sites with broken roads", "Long highway trips", "Delegations that travel in matching cars"],
    notFor: "Narrow lanes in Old Dhaka, where a sedan gets closer to the door.",
    luggage: "Four passengers and their suitcases fit well. With the third row in use, plan on hand luggage only.",
    goodToKnow: [
      {
        heading: "When an SUV is worth it",
        body: "Inside the city a sedan does the same job for less. Pay for the SUV when the guest matters, the road is poor, or the drive is long enough for the extra comfort to count.",
      },
    ],
    faqs: [
      { question: "Can I rent a Prado in Dhaka?", answer: "Yes, with a driver, by the day or by the month. We list more than one model year of Land Cruiser Prado, and each has its own page and day rate." },
      { question: "Do you have several matching SUVs for a delegation?", answer: "Send us the dates and the number of cars. We tell you which models we can hold for the same day and plan them under one contact." },
    ],
    related: [
      { href: "/compare/sedan-vs-suv", label: "Sedan or SUV?" },
      { href: "/embassy-delegation-transport", label: "Embassy and delegation transport" },
    ],
  },
  {
    slug: "prado",
    match: /prado/i,
    label: "Prado",
    heading: "Prado rental in Dhaka.",
    metaTitle: "Prado Rent in Dhaka: Land Cruiser Prado with Driver",
    metaDescription: "Rent a Toyota Land Cruiser Prado in Dhaka with a driver, by the day or month.",
    lede: "The Toyota Land Cruiser Prado with a driver, for guests who matter and roads that do not behave.",
    answer:
      "You can rent a Toyota Land Cruiser Prado in Dhaka with a driver, by the day or by the month. It carries up to six passengers, and four with suitcases. Companies, embassies and families book it for guests, site visits and long highway trips.",
    priceNoun: "a Prado",
    suits: ["Embassy and protocol movements", "Directors and foreign guests", "Project sites and hill roads", "Weddings and formal arrivals"],
    notFor: "Everyday errands in the city. A Premio does those for far less, and it parks more easily.",
    luggage: "Four passengers with a suitcase each fit well. If the third row is in use, there is room for hand luggage only.",
    goodToKnow: [
      {
        heading: "Older or newer model?",
        body: "Both are the same size and come with the same driver standard. The newer model costs more and is the usual choice for formal guests. For a field trip or a family drive, the older one does the same work for less.",
      },
      {
        heading: "Prado for a hill trip",
        body: "For Bandarban, Rangamati or a project road, tell us the last stretch before the destination. The desk checks the road with the driver before you travel.",
      },
    ],
    faqs: [
      { question: "Can I rent a Prado without a driver?", answer: "No. Every car we rent comes with our own driver, the Prado included." },
      { question: "Can I book two or more Prados for the same day?", answer: "Ask early. We tell you how many we can hold for your date, and we fill the rest with a car of the same class if you agree." },
    ],
    related: [
      { href: "/embassy-delegation-transport", label: "Embassy and delegation transport" },
      { href: "/routes/dhaka-to-bandarban", label: "Dhaka to Bandarban" },
    ],
  },
  {
    slug: "hiace-microbus",
    match: /hiace|h-?1\b/i,
    label: "Microbus (Hiace, H1)",
    heading: "Hiace and microbus rental in Dhaka.",
    metaTitle: "Hiace Microbus Rent in Dhaka: Price per Day with Driver",
    metaDescription: "Rent a Toyota Hiace or Hyundai H1 microbus in Dhaka with a driver for staff, family and tours.",
    lede: "One vehicle for up to 11 people, with a driver. For staff, families, tours, weddings and airport groups.",
    answer:
      "A microbus carries up to 11 passengers and the driver. You can rent a Toyota Hiace, which costs less and holds plenty of luggage, or a Hyundai H1, which is newer and quieter. Both are air-conditioned.",
    priceNoun: "a Hiace or microbus",
    suits: ["Groups of 7 to 11 people", "Staff pick and drop by the month", "Cox’s Bazar, Sylhet and Bandarban tours", "Guests at a wedding or a conference", "Airport groups with many suitcases"],
    notFor: "More than 11 passengers. The 29-seat bus is the next size up.",
    luggage: "Eight passengers with suitcases travel well. If all 11 seats are taken, count on small bags, or send the luggage in a second car.",
    goodToKnow: [
      {
        heading: "Hiace or Hyundai H1?",
        body: "Choose the Hiace when the price and the space matter most. Choose the H1 when guests are travelling and a smoother, quieter cabin is worth the extra.",
      },
      {
        heading: "Taking a microbus out of Dhaka",
        body: "Most tours are one microbus and one driver for two to four days. Tell us the towns and the nights. The quote shows how fuel, tolls and the driver’s stay are paid.",
      },
    ],
    faqs: [
      { question: "How many seats does a Hiace have?", answer: "Our Hiace has 12 seats: 11 passengers and the driver." },
      { question: "Can I rent a microbus by the month for staff?", answer: "Yes. Send the route, the hours and the number of staff, and we write one monthly quote with the driver included." },
      { question: "Is the microbus air-conditioned?", answer: "Yes. The Hiace and both Hyundai H1 models are air-conditioned." },
    ],
    related: [
      { href: "/compare/noah-vs-hiace", label: "Noah or Hiace?" },
      { href: "/services/event-transport", label: "Event transport" },
      { href: "/routes/dhaka-to-coxs-bazar", label: "Dhaka to Cox’s Bazar" },
    ],
  },
  {
    slug: "bus",
    match: /civilian|coaster|\bbus\b/i,
    label: "Bus (29 seats)",
    heading: "Bus rental in Dhaka.",
    metaTitle: "Bus Rent in Dhaka: 29-Seat AC Bus with Driver",
    metaDescription: "Rent a 29-seat AC bus in Dhaka, coaster size, for a picnic, wedding, event or staff.",
    lede: "A 29-seat air-conditioned bus with a driver, the size many people call a coaster. For picnics, weddings, events and staff.",
    answer:
      "You can rent a 29-seat air-conditioned bus in Dhaka with a driver. Ours is a Nissan Civilian, the same size as the Toyota Coaster, and it carries up to 28 passengers. For larger groups we arrange bigger coaches on request.",
    priceNoun: "a 29-seat bus",
    suits: ["Office and school picnics", "Wedding guests between home and venue", "Conferences and trade shows", "Staff transport on a fixed route", "Tour groups"],
    notFor: "Narrow residential roads. We agree a meeting point on a main road close by.",
    luggage: "There is a luggage compartment. For a tour with a suitcase for every person, tell us the number of bags so we can check the space.",
    goodToKnow: [
      {
        heading: "Planning a picnic or event bus",
        body: "Send the date, the pickup point, the destination and the number of people. Say when you want to start back, so the driver’s hours and any overtime are clear in the quote. Winter weekends fill first: book early for December to February.",
      },
      {
        heading: "When you need more than one bus",
        body: "Over 28 people, you can take two buses or a bus and a microbus. Two vehicles also let one group leave earlier.",
      },
    ],
    faqs: [
      { question: "Is this a coaster bus?", answer: "It is the same size. Our 29-seat bus is a Nissan Civilian, which many people also call a coaster." },
      { question: "Do you have a bus for more than 29 people?", answer: "Larger coaches, up to about 45 seats, are arranged on request. Send the date and the headcount and we tell you what is free." },
    ],
    related: [
      { href: "/services/event-transport", label: "Event transport" },
      { href: "/services/wedding-car-rental", label: "Wedding cars and guest buses" },
      { href: "/corporate-car-rental", label: "Staff transport" },
    ],
  },
  {
    slug: "luxury",
    match: /alphard|prado/i,
    label: "Luxury and VIP",
    heading: "Luxury car rental in Dhaka.",
    metaTitle: "Luxury Car Rental in Dhaka: Alphard, Prado with Driver",
    metaDescription: "Rent a Toyota Alphard or Land Cruiser Prado in Dhaka with a driver for VIP guests and weddings.",
    lede: "Toyota Alphard and Land Cruiser Prado with a driver, for guests you want to look after. BMW and Mercedes on request.",
    answer:
      "For VIP guests we rent the Toyota Alphard, with captain seats and a quiet cabin, and the Land Cruiser Prado. Both come with a driver. BMW and Mercedes sedans can be arranged on request.",
    priceNoun: "a luxury car",
    suits: ["Board members and foreign guests", "Bride and groom cars", "Embassy and protocol movements", "Airport arrivals that should feel easy"],
    notFor: "A tight budget: a Premio with the same driver standard does city work for far less.",
    luggage: "The Alphard takes four guests with suitcases in comfort. With six passengers, send the bags in a second car.",
    goodToKnow: [
      {
        heading: "Alphard or Prado?",
        body: "Take the Alphard when the passenger wants to work or rest on the way in a captain seat. Take the Prado when the route leaves good roads, or when the car should look the part at a formal arrival.",
      },
    ],
    faqs: [
      { question: "Can I rent an Alphard for a wedding?", answer: "Yes, with a driver. Tell us the date, the venues and whether you want decoration, so it can be written into the quote." },
      { question: "Can I rent a BMW or Mercedes in Dhaka?", answer: "On request. They are not on the daily list, so ask a few days ahead and we confirm the car and the price." },
    ],
    related: [
      { href: "/embassy-delegation-transport", label: "Embassy and delegation transport" },
      { href: "/services/wedding-car-rental", label: "Wedding cars" },
      { href: "/airport-car-rental", label: "Airport pickup" },
    ],
  },
];

export const getFleetType = (slug: string) => fleetTypes.find((t) => t.slug === slug);
