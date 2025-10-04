import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const capitalizeWords = (str) => {
  if (!str || typeof str !== "string") return "";
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};
