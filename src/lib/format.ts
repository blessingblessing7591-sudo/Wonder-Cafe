export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function dietLabel(diet: "vegetarian" | "non-vegetarian") {
  return diet === "vegetarian" ? "Vegetarian" : "Non-vegetarian";
}
