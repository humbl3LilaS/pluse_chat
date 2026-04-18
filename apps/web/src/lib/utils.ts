import { twMerge } from "tailwind-merge";

type ClassDictionary = Record<string, boolean | null | undefined>;
type ClassValue
  = | ClassDictionary
    | ClassValue[]
    | number
    | string
    | null
    | undefined
    | false;

function flattenClasses(input: ClassValue): string[] {
  if (!input) {
    return [];
  }

  if (typeof input === "string" || typeof input === "number") {
    return [String(input)];
  }

  if (Array.isArray(input)) {
    return input.flatMap(flattenClasses);
  }

  return Object.entries(input)
    .filter(([, include]) => Boolean(include))
    .map(([className]) => className);
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(inputs.flatMap(flattenClasses).join(" "));
}
