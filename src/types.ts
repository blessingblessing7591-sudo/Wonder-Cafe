export type Diet = "vegetarian" | "non-vegetarian";

export type MenuGroup = "food" | "snack" | "drink";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  country: string;
  category: string;
  group: MenuGroup;
  description: string;
  ingredients: string[];
  diet: Diet;
  allergens: string[];
  image: string;
  popular?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  chefSpecial?: boolean;
}

export interface CartLine {
  id: string;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  mobile: string;
  email: string;
  fulfillment: "delivery" | "pickup";
  address: string;
  notes: string;
}

export interface OrderLine {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customer: CustomerDetails;
  items: OrderLine[];
  total: number;
}
