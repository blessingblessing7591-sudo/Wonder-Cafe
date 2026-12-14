import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { categories, countries, menuItems } from "../data/menu.ts";
import type { Diet, MenuGroup } from "../types.ts";
import { usePageTitle } from "../lib/usePageTitle.ts";
import { MenuCard } from "../components/MenuCard.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

export function MenuPage() {
  usePageTitle("Menu");
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  const group = (params.get("group") ?? "all") as MenuGroup | "all";
  const category = params.get("category") ?? "all";
  const country = params.get("country") ?? "all";
  const diet = (params.get("diet") ?? "all") as Diet | "all";
  const sort = (params.get("sort") ?? "featured") as SortKey;

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params);
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === "all" || (key === "sort" && value === "featured")) merged.delete(key);
      else merged.set(key, value);
    });
    setParams(merged, { replace: true });
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = menuItems.filter((item) => {
      const matchesQuery =
        !needle ||
        item.name.toLowerCase().includes(needle) ||
        item.country.toLowerCase().includes(needle) ||
        item.category.toLowerCase().includes(needle) ||
        item.description.toLowerCase().includes(needle);
      const matchesGroup = group === "all" || item.group === group;
      const matchesCategory = category === "all" || item.category === category;
      const matchesCountry = country === "all" || item.country === country;
      const matchesDiet = diet === "all" || item.diet === diet;
      return matchesQuery && matchesGroup && matchesCategory && matchesCountry && matchesDiet;
    });

    return list.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return Number(Boolean(b.popular)) - Number(Boolean(a.popular));
    });
  }, [query, group, category, country, diet, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <SectionHeading
        eyebrow="The Golden Era Collection"
        title="The Wonder Café Menu"
        text="Search, filter by country or diet, and sort by price. Every plate lists origin, ingredients and allergens."
      />

      <div className="framed mt-10 grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-6">
        <label className="xl:col-span-2">
          <span className="mb-2 block font-logo text-[0.62rem] tracking-[0.16em] uppercase">Search</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gold" size={16} />
            <input
              className="field pl-10"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                update({ q: event.target.value });
              }}
              placeholder="Search food, country or category"
            />
          </span>
        </label>
        <label>
          <span className="mb-2 block font-logo text-[0.62rem] tracking-[0.16em] uppercase">Collection</span>
          <select className="field" value={group} onChange={(event) => update({ group: event.target.value })}>
            <option value="all">All collections</option>
            <option value="food">Foods</option>
            <option value="snack">Snacks</option>
            <option value="drink">Drinks</option>
          </select>
        </label>
        <label>
          <span className="mb-2 block font-logo text-[0.62rem] tracking-[0.16em] uppercase">Category</span>
          <select className="field" value={category} onChange={(event) => update({ category: event.target.value })}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-2 block font-logo text-[0.62rem] tracking-[0.16em] uppercase">Country</span>
          <select className="field" value={country} onChange={(event) => update({ country: event.target.value })}>
            <option value="all">All countries</option>
            {countries.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-2 block font-logo text-[0.62rem] tracking-[0.16em] uppercase">Diet</span>
          <select className="field" value={diet} onChange={(event) => update({ diet: event.target.value })}>
            <option value="all">All diets</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-vegetarian</option>
          </select>
        </label>
        <label className="xl:col-span-2">
          <span className="mb-2 block font-logo text-[0.62rem] tracking-[0.16em] uppercase">Sort by price</span>
          <select className="field" value={sort} onChange={(event) => update({ sort: event.target.value })}>
            <option value="featured">Featured first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
        <div className="flex items-end xl:col-span-4">
          <p className="text-sm text-ink/70">{filtered.length} items on the table</p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center font-display text-3xl text-brown">No plates match those filters.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
