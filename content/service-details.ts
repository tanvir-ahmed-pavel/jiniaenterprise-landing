import type { FaqItem } from "@/lib/seo/types";

export type ServiceDetailPage = {
  slug: string;
  title: string;
  description: string;
  answer: string;
  whoFor: string;
  whatsIncluded: string[];
  howItWorks: string[];
  vehicleNotes: string;
  planningTips: string[];
  faqs: FaqItem[];
  relatedPaths: string[];
};

export const serviceDetails: ServiceDetailPage[] = [
  {
    slug: "wedding-car-rental",
    title: "Wedding Car Rental in Dhaka with Driver",
    description:
      "Chauffeur-driven wedding and reception transport in Dhaka—bride/groom cars, guest microbuses, and timed venue moves. Request availability from Jinia Enterprise.",
    answer:
      "Wedding transport is arranged as chauffeur-driven hire timed to holud, nikah/reception, and guest shuttle legs. Share venue names, dressing-point addresses, headcount, and ceremony timeline so vehicles and drivers can be scheduled without rushing.",
    whoFor:
      "Couples and families who need reliable decorated or plain chauffeur cars for the wedding party, plus microbuses or coaches for guest groups moving between home, venue, and hotel.",
    whatsIncluded: [
      "Chauffeur-driven cars for principal family movements when booked",
      "Group vehicles (e.g. Hiace, larger coaches) for guest transfers subject to availability",
      "Timed pickup windows aligned to your ceremony schedule",
      "Coordination contact for the wedding-day point person",
    ],
    howItWorks: [
      "Send event date(s), venues, approximate guest vehicle needs, and VIP car preferences.",
      "Confirm how many vehicles, duty hours, and decoration expectations (if any).",
      "Receive a quote; decorations and overtime rules must be explicit.",
      "Share a day-of coordinator phone number and final timeline 24–48 hours prior.",
      "Drivers follow the agreed run sheet; major time shifts should be messaged early.",
    ],
    vehicleNotes:
      "Luxury MPVs and SUVs are often requested for the wedding couple when available; sedans and Noah/H1 classes support family movements; Hiace and AC coaches support guest groups. Availability on peak wedding dates books out—enquire early.",
    planningTips: [
      "Peak wedding evenings in Dhaka mean heavy traffic near popular venues—build buffer.",
      "If multiple neighborhoods are involved (e.g. Dhanmondi home, Gulshan venue), list the sequence.",
      "Clarify whether cars wait through the ceremony or return for a later exit.",
      "Guest shuttle loops need a clear loading point and a staff member directing passengers.",
    ],
    faqs: [
      {
        question: "Can cars be decorated for the wedding?",
        answer:
          "Decoration requests can be discussed at booking. Do not assume flowers or ribbons are included unless written into the confirmation.",
      },
      {
        question: "Do you provide multiple vehicles for one wedding?",
        answer:
          "Yes, subject to fleet availability. Many weddings combine one or two principal cars with guest microbuses—share the full list early.",
      },
      {
        question: "What happens if the ceremony runs late?",
        answer:
          "Overtime and extended waiting follow the terms on your quote. Tell the desk as soon as timings slip so drivers and later trips can adjust.",
      },
    ],
    relatedPaths: [
      "/services",
      "/vehicles",
      "/booking",
      "/contact",
    ],
  },
  {
    slug: "event-transport",
    title: "Event Transport & Group Shuttle Rental in Dhaka",
    description:
      "Microbus and AC bus rental with drivers for conferences, concerts, campus events, and corporate offsites in Dhaka. Coordinate group moves with Jinia Enterprise.",
    answer:
      "Event transport covers timed shuttles and group moves with chauffeur-driven Hiace microbuses and larger AC coaches when available. Share venue gates, guest headcount, and wave timings so loading stays orderly.",
    whoFor:
      "Event organizers, HR teams, universities, and agencies moving attendees between hotels, venues, and overflow parking without relying on ad-hoc rides.",
    whatsIncluded: [
      "Driver-operated microbuses and coaches subject to availability",
      "Run-of-show aligned pickup waves when you provide a schedule",
      "Agreed loading points and contact persons on site",
      "Coordination for staggered returns after the program ends",
    ],
    howItWorks: [
      "Send event date, venues, estimated headcount per wave, and hotel list if any.",
      "Select vehicle sizes (for example a 12-seat Hiace or a 29-seat bus) and number of units.",
      "Confirm duty start/end, waiting rules, and overtime in the quote.",
      "Appoint an on-site transport lead to release buses at each wave.",
      "Reconfirm final numbers the day before when possible.",
    ],
    vehicleNotes:
      "Toyota Hiace-class vehicles suit smaller groups; the 29-seat AC bus takes larger ones, and bigger coaches can be arranged on request. Mixing vehicle sizes is common when hotels are spread across Gulshan, Banani, and downtown.",
    planningTips: [
      "Venue security often requires vehicle registration lists—collect them early.",
      "Rain plans matter: covered loading points reduce delay.",
      "Do not overfill vehicles; count instruments, booth kits, or luggage separately.",
      "Post-event exits jam nearby roads—stage buses where marshals can find them.",
    ],
    faqs: [
      {
        question: "Can you run hotel-to-venue loops all day?",
        answer:
          "Shuttle loops can be designed when duty hours and wave counts are clear. Continuous looping without breaks still needs driver rest baked into the plan.",
      },
      {
        question: "How many guests fit in a Hiace?",
        answer:
          "Hiace configurations vary; plan using the seated capacity of the assigned vehicle (our Hiace takes up to 11 passengers) and leave margin for luggage. Confirm the exact unit on your booking.",
      },
      {
        question: "Do you provide on-board hosts or only drivers?",
        answer:
          "Standard service is chauffeur/driver operation. Passenger marshaling is usually handled by your event staff unless separately agreed.",
      },
    ],
    relatedPaths: [
      "/services",
      "/vehicles",
      "/corporate-car-rental",
      "/booking",
    ],
  },
  {
    slug: "tourist-transport",
    title: "Tourist Car Rental with Driver in Bangladesh",
    description:
      "Chauffeur-driven tourist transport from Dhaka for city sightseeing days and outstation trips such as Sylhet, Sreemangal, Chattogram, and Cox’s Bazar.",
    answer:
      "Tourist hire is chauffeur-driven: you bring the itinerary, we supply the car and driver. Popular patterns include a Dhaka city day plus outstation legs. We do not invent guided-tour claims—ask if you need transport only or help sequencing realistic driving hours.",
    whoFor:
      "Visitors, diaspora families, and small tour parties who want a private vehicle instead of piecing together multiple rides across Bangladesh’s highways.",
    whatsIncluded: [
      "Private chauffeur-driven vehicle for agreed dates",
      "City and outstation routing based on your stop list",
      "Help checking whether a same-day plan is realistic for driving time",
      "Airport start or end when combined with DAC transfer",
    ],
    howItWorks: [
      "List must-see stops and nights (Dhaka only vs multi-city).",
      "We suggest vehicle size from passenger and luggage count.",
      "Quote covers driving days, fuel assumptions, and overnight rules.",
      "You confirm hotels/pins; driver follows the agreed daily plan.",
      "Adjustments on the road should stay within safe duty hours.",
    ],
    vehicleNotes:
      "Noah and H1 are popular for families; sedans suit couples with light bags; SUVs add comfort on long legs when available; Hiace serves friend groups. Coaches are for larger touring parties booked as group transport.",
    planningTips: [
      "Highway days to Cox’s Bazar or Sylhet need early starts—do not stack too many stops.",
      "Share hotel pins in Google-friendly form to avoid hunting addresses.",
      "Photography stops are fine when brief; long unplanned detours affect overtime.",
      "Carry water and plan meal breaks; drivers appreciate stated rest stops.",
    ],
    faqs: [
      {
        question: "Is this a packaged sightseeing tour with a guide?",
        answer:
          "Our core offering is vehicle and driver. Licensed guiding is separate unless you arrange your own guide to ride along. Ask if you need transport-only confirmation on the quote.",
      },
      {
        question: "Which outstation destinations do you commonly drive?",
        answer:
          "Frequently requested routes include Cox’s Bazar, Sylhet, Chattogram, and Sreemangal, alongside other Bangladesh destinations when scheduled in advance.",
      },
      {
        question: "Can tourists book after landing at DAC?",
        answer:
          "Advance booking is strongly preferred. Same-day requests sometimes work subject to availability—message flight details as early as you can.",
      },
    ],
    relatedPaths: [
      "/car-rental-with-driver",
      "/airport-car-rental",
      "/vehicles",
      "/booking",
    ],
  },
];

export function getServiceDetailBySlug(
  slug: string,
): ServiceDetailPage | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}
