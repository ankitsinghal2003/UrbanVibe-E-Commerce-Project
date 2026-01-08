import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Format price in Indian Rupees
export function formatPrice(price) {
  if (price === null || price === undefined) return "₹0";
  // Convert USD to INR (assuming 1 USD = 83 INR)
  const priceInINR = Number(price) * 90;
  return `₹${priceInINR.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

// Format price without conversion (just change symbol)
export function formatPriceSymbol(price) {
  if (price === null || price === undefined) return "₹0";
  return `₹${Number(price).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}
