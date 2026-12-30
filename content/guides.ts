import type { BlogPost } from "@/lib/data/types";

/**
 * Guides that live with the code. They appear in the journal next to the posts from Renta; a Renta post with the same
 * address wins. {rate:noah} becomes the live day rate of that car type, so a guide never shows an old price.
 */
type Guide = { slug: string; title: string; excerpt: string; cover: string; date: string; body: string };

const photo = (name: string) => `/images/vehicles/photos/${name}-side.webp`;

const list: Guide[] = [
  {
    slug: "how-much-does-it-cost-to-rent-a-car-in-dhaka",
    title: "How Much Does It Cost to Rent a Car in Dhaka?",
    excerpt: "Day rates by car type, what the rate covers, and the four things that move the final price up or down.",
    cover: photo("toyota-f-premio-2012-15"),
    date: "2026-12-30",
    body: `A car with a driver in Dhaka is priced by the day, and the car type sets the starting rate. These are our current day rates, with the driver, inside the city.

- **Sedan, up to 4 people:** {rate:sedan}
- **Noah, up to 6 people:** {rate:noah}
- **Hiace or H1, up to 11 people:** {rate:hiace-microbus}
- **SUV:** {rate:suv}
- **29-seat bus:** {rate:bus}

Every car and its rate is on the [price list](/pricing).

## What the day rate covers

The car and the driver for a day inside Dhaka. A full day usually means 10 to 12 hours. Fuel, extra hours and tolls are written in the quote, so you see them before you agree.

## What moves the price

1. **Hours.** Past the agreed hours, overtime applies. Ask for the hourly figure before the trip, not after.
2. **Fuel.** Some quotes include it and some do not. A low rate without fuel can cost more than a higher rate with it.
3. **Distance.** Outside Dhaka, the quote adds distance, tolls and the driver’s stay.
4. **Dates.** Eid, the wedding season and long weekends fill up. Early booking gives you more cars to choose from.

## How to compare two quotes

Put both in one list: car, hours, fuel, overtime rate, tolls and parking. If one line is missing, ask for it in writing. The cheaper headline is often the one with the most missing lines.

## How to get your price

Send the date, the pickup point, where you are going and how many people. [Here is how booking works](/how-to-book).`,
  },
  {
    slug: "fuel-overtime-and-tolls-in-a-car-rental-quote",
    title: "Fuel, Overtime and Tolls: How to Read a Car Rental Quote",
    excerpt: "The small lines decide what you pay. What each one means, and the question to ask about it.",
    cover: photo("toyota-axio-2012-15"),
    date: "2026-12-30",
    body: `Two quotes for the same car can differ by a lot once the trip is over. The reason is usually in the small lines. Here is what they mean.

## Fuel

Either the price includes fuel, or you pay for it. If you pay, ask how it is measured: by the kilometre, or by filling the tank at the start and the end. For a trip out of Dhaka, ask for one figure with fuel included.

## Hours and overtime

A full day is usually 10 to 12 hours. Ask two things: when the clock starts, and what one extra hour costs. If your evening may run late, agree on that figure in the morning.

## Tolls and parking

Bridges, expressways and parking add up on a long route. The quote should say whether they are included or paid as you go. If you pay as you go, keep the slips.

## The driver’s stay

On an overnight trip the driver needs a place to sleep and a meal. In our [quotes for trips outside Dhaka](/routes), the driver’s stay is part of the price.

## Empty return

If you travel one way, the car drives back empty. That is why a one-way trip rarely costs half of a return trip.

## A quote you can trust has six lines

1. The car, by name
2. The date and the hours
3. Who pays for fuel
4. The overtime rate
5. Tolls and parking
6. The driver’s stay, if you sleep away

Missing one? Ask before you say yes. Our [price list](/pricing) shows where the day rate starts for each car.`,
  },
  {
    slug: "monthly-car-rental-cost-in-dhaka-what-decides-the-price",
    title: "Monthly Car Rental in Dhaka: What Decides the Price",
    excerpt: "A month is not thirty day rates. The five answers that set your monthly quote, and what to put in the agreement.",
    cover: photo("toyota-allion-2012-15"),
    date: "2026-12-30",
    body: `People often multiply the day rate by thirty and stop there. A monthly car is priced in a different way, because one driver and one car follow one routine.

## Five answers that set the price

1. **Which car?** A sedan suits one or two people and an office run. A [Noah](/fleet/noah) or a [microbus](/fleet/hiace-microbus) suits a team.
2. **How many hours a day?** Eight hours and twelve hours are different jobs.
3. **How many days a week?** Say which day the driver rests.
4. **Who pays for fuel?** Many offices prefer to pay fuel by the slip. Others want one figure.
5. **How often outside Dhaka?** Name the towns, even if it is once a month.

## What to put in the agreement

- The working hours and the overtime rate
- Days off and public holidays
- What happens when the driver is ill or the car is in the workshop
- Who approves extra trips
- The billing date and the name on the invoice

## When a month makes sense

If you use a car on most working days, a monthly car is simpler: the driver knows your routes and there is one bill. If you need a car two or three times a month, book by the day.

See [monthly car rental](/monthly-car-rental), or the [company packages](/corporate-car-rental) if the car is for an office.`,
  },
  {
    slug: "picnic-bus-rental-in-dhaka-planning-checklist",
    title: "Picnic Bus Rental in Dhaka: A Planning Checklist",
    excerpt: "How many seats to book, when to leave, and what to tell the bus company so the day runs on time.",
    cover: photo("nissan-civilian-29-seater"),
    date: "2026-12-30",
    body: `Picnic season runs through the winter, and Fridays and Saturdays go first. This is the order that works.

## Count people, then seats

Our bus has 29 seats: 28 for passengers and one for the driver. Count children as seats. If you are 35, a bus and a [microbus](/fleet/hiace-microbus) together can suit you better than two buses.

## Fix the plan before you ask the price

- The date and the start time
- One pickup point, or a list of stops in order
- The picnic spot and its address
- The time you want to leave the spot
- Food, sound system or anything large you will carry

With these, you get one price for the day.

## Leave early

Most groups lose the first hour at the pickup point. Tell everyone a time 30 minutes before the real one, and choose one pickup point with room for a bus to stand.

## Ask the picnic spot

- Can a 29-seat bus enter and park?
- Is there a parking fee?
- When must vehicles leave?

## On the day

Give the driver one phone number to follow. Two people giving directions is the most common reason a bus takes a wrong turn.

The [bus page](/fleet/bus) shows the current day rate: {rate:bus}.`,
  },
  {
    slug: "wedding-car-booking-checklist-dhaka",
    title: "Wedding Cars in Dhaka: What to Book and When",
    excerpt: "The couple’s car, the family, the guests, and a simple run sheet that keeps them on time.",
    cover: photo("toyota-alphard-2017-19"),
    date: "2026-12-30",
    body: `A wedding has three kinds of travel, and each needs a different car. Plan them apart and the day is calm.

## 1. The couple

One car that stays with them all day. A sedan is classic, a [Prado](/fleet/prado) stands taller, and an Alphard has room for a heavy sari or sherwani. If you want flowers, say who decorates the car and how long it takes.

## 2. The family

A [Noah](/fleet/noah) takes up to six people. It is also the car that goes back for the ring, the gift or the aunt who was left behind. Keep it free of other duties.

## 3. The guests

A [microbus or a bus](/fleet/hiace-microbus) between the home, the hotel and the venue. Two trips with one bus are often cheaper than two buses. Check the times first.

## The run sheet

Write one line for each move:

- Time
- From and to
- Who rides
- Which car
- One phone number

Send it to us a day or two before. Each driver then has the part that matters to that driver.

## When to book

As soon as the date is fixed. In the winter season, good cars for Fridays go first. See [wedding car rental](/services/wedding-car-rental) for how we plan the day.`,
  },
  {
    slug: "from-dhaka-airport-to-your-home-district-by-car",
    title: "From Dhaka Airport to Your Home District by Car",
    excerpt: "Landing from abroad with family and bags? Which car to book, what to send, and how long the drive takes.",
    cover: photo("hyundai-h1-2019-20"),
    date: "2026-12-30",
    body: `If you live abroad and your home is outside Dhaka, you can go straight from the airport. One car, one driver, no change in the city.

## Which car

- **Up to 3 people with large suitcases:** a sedan can work, but the boot fills fast
- **4 to 5 people:** a [Noah](/fleet/noah)
- **A family with many bags, or relatives who come to meet you:** a [microbus](/fleet/hiace-microbus)

Count the bags before the people. Two large suitcases each is normal on a long-haul ticket.

## What to send before you fly

1. Flight number and landing time
2. How many people and how many large bags
3. The full address, with the upazila
4. A phone number that works on WhatsApp after you land
5. Whether the car should wait there, or return the same day

## How long it takes

From Dhaka, in normal traffic:

- **Cumilla:** 2 to 4 hours
- **Mymensingh:** 3 to 5 hours
- **Sylhet:** 6 to 9 hours
- **Chattogram:** 6 to 9 hours
- **Rangpur:** 6 to 9 hours

More towns are on the [routes page](/routes). Before Eid, plan for much longer.

## Landing at night

Book while the desk is open, 9am to 10pm Dhaka time. After a long flight, think about sleeping one night in Dhaka and leaving at dawn. The road is emptier and everyone is rested, the driver too.

[Airport pickup](/airport-car-rental) explains where the driver meets you.`,
  },
  {
    slug: "one-day-trips-from-dhaka-by-car",
    title: "One-Day Trips from Dhaka by Car",
    excerpt: "Five places you can see and still sleep at home, with the car that suits each.",
    cover: photo("toyota-x-noah-2015-18"),
    date: "2026-12-30",
    body: `With a car and a driver you can leave Dhaka after breakfast and be home for dinner. Start before 7am and you miss the worst traffic both ways.

## Sonargaon

The old capital, with the folk art museum and the merchant street of Panam Nagar. It is the closest of the five, so a half day can be enough. Check the closing day before you go.

## Mawa and the Padma Bridge

People drive down the expressway for fresh hilsa by the river and a view of the bridge. Evenings are popular, so book the car for later hours and agree the overtime first.

## Gazipur

Bhawal forest, resorts and picnic spots. The road is short but often slow. For an office group, take a [bus](/fleet/bus) or a [microbus](/fleet/hiace-microbus).

## Cumilla

The Buddhist ruins at Mainamati, the war cemetery, and roshmalai to take home. Allow 2 to 4 hours each way. See [Dhaka to Cumilla](/routes/dhaka-to-cumilla).

## Mymensingh

The Brahmaputra riverside and the old zamindar houses, with Muktagacha and its monda nearby. Allow 3 to 5 hours each way. See [Dhaka to Mymensingh](/routes/dhaka-to-mymensingh).

## Which car

A sedan for up to four. A [Noah](/fleet/noah) for a family of six. If you carry food and a football, take the bigger one.

Tell us the place and the time you want to be home, and you get [one price for the day](/how-to-book).`,
  },
  {
    slug: "book-a-car-in-bangladesh-with-chatgpt-or-claude",
    title: "How to Book a Car in Bangladesh with ChatGPT or Claude",
    excerpt: "Your AI assistant can find the car, tell you the day rate and send the request. What to say, and what to check.",
    cover: photo("toyota-land-cruiser-prado-2016-20"),
    date: "2026-12-30",
    body: `You can plan a trip with an AI assistant and send the car request from the same chat. Here is how it works with us.

## Connect it once

In an assistant that allows custom connectors, add our address from the [AI assistants page](/ai-assistants). It is free and needs no account with us.

## Say what you need

Write it the way you would tell a friend:

> I land in Dhaka on Friday at 8pm with my family, five people and six bags. We need a car to Banani. Ask Jinia Enterprise for the price.

The assistant looks up which cars fit and what they cost a day. Then it asks for your name and phone number.

## Check before you say yes

- The date, and whether it means this week or next
- Your phone number, with the country code
- The pickup point
- The number of people and bags

A good assistant reads these back and asks before it sends anything. Say yes only when they are right.

## What happens next

Our desk receives the request, and a person replies to your phone with the car and the final price. Nothing is booked or charged until you agree.

## If your assistant cannot connect

Ask it to write a WhatsApp message for us with your trip in it. Open the link and press send. You can also [book yourself](/how-to-book) in a minute.`,
  },
];

export const guides: BlogPost[] = list.map((g) => ({
  id: `guide-${g.slug}`,
  title: g.title,
  slug: g.slug,
  excerpt: g.excerpt,
  content: g.body,
  cover_image: g.cover,
  author: "Jinia Enterprise",
  is_published: true,
  created_at: `${g.date}T06:00:00Z`,
  updated_at: `${g.date}T06:00:00Z`,
}));
