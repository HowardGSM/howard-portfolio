import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merges Tailwind classes intelligently (later classes override earlier
// conflicting ones) while still allowing conditional classes via clsx.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
