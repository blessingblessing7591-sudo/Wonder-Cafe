export interface Review {
  id: string;
  name: string;
  place: string;
  rating: number;
  quote: string;
}

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Meera S.",
    place: "Thoothukudi",
    rating: 5,
    quote:
      "The lemon tart tasted like a quiet Paris afternoon. The room is warm, the coffee is careful, and the gold light makes every plate feel ceremonial.",
  },
  {
    id: "r2",
    name: "Arun K.",
    place: "Tirunelveli",
    rating: 5,
    quote:
      "I came for the katsu sandwich and stayed for the cappuccino. Wonder Café feels like a small European room that somehow belongs on this coast.",
  },
  {
    id: "r3",
    name: "Fathima R.",
    place: "Thoothukudi",
    rating: 5,
    quote:
      "The mango juice and baklava together were a lovely surprise. Staff were unhurried, and the vintage details made the evening feel special.",
  },
  {
    id: "r4",
    name: "Daniel P.",
    place: "Madurai",
    rating: 4,
    quote:
      "A proper international menu with honest Indian prices. The tiramisu is the plate I would send a friend to try first.",
  },
  {
    id: "r5",
    name: "Lakshmi V.",
    place: "Thoothukudi",
    rating: 5,
    quote:
      "We celebrated a birthday here. The cheesecake, the rose lemonade and the wooden tables made it feel like a scene from an old film.",
  },
  {
    id: "r6",
    name: "Joseph M.",
    place: "Nagercoil",
    rating: 5,
    quote:
      "Korean chicken, Italian pizza and a Turkish coffee in one sitting. Every bite really did feel like a small story.",
  },
];
