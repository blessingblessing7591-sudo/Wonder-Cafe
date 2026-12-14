import { drinks } from "./drinks.ts";
import { foods } from "./foods.ts";
import { snacks } from "./snacks.ts";
import type { MenuGroup, MenuItem } from "../types.ts";

export const menuItems: MenuItem[] = [...foods, ...snacks, ...drinks];

export function getMenuItem(id: string) {
  return menuItems.find((item) => item.id === id);
}

export function itemsByGroup(group: MenuGroup) {
  return menuItems.filter((item) => item.group === group);
}

export const categories = [...new Set(menuItems.map((item) => item.category))];

export const countries = [...new Set(menuItems.map((item) => item.country))].sort((a, b) =>
  a.localeCompare(b),
);

export const featuredItems = menuItems.filter((item) => item.popular).slice(0, 8);

export const chefSpecials = menuItems.filter((item) => item.chefSpecial).slice(0, 6);

export const bestSellers = menuItems.filter((item) => item.bestSeller).slice(0, 6);
