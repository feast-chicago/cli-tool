import { SOCIAL_PLATFORMS, SocialPlatform } from "../types/layout";

export function formatNumberAsDigits(value: string | number): number {
  const digits = String(value).replace(/\D/g, "");
  return parseInt(digits);
}

export function formatPhoneNumberAsString(value: string | number): string {
  // Strip everything that isn't a digit
  const digits = String(value).replace(/\D/g, "");

  // Format as +1 (XXX) XXX-XXXX
  if (digits.length === 0) return "";
  if (digits.length <= 1) return `+${digits}`;
  if (digits.length <= 4) return `+${digits[0]} (${digits.slice(1)}`;
  if (digits.length <= 7)
    return `+${digits[0]} (${digits.slice(1, 4)}) ${digits.slice(4)}`;
  if (digits.length <= 11)
    return `+${digits[0]} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 11)}`;

  // Cap at 11 digits (+1 and 10-digit number)
  return `+${digits[0]} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 11)}`;
}

export function toProperCase(text: string | null) {
  if (!text) return "";

  const arr = text.split(" ");
  const result: string[] = [];

  for (const word of arr) {
    const firstLetter = word[0];
    const restOfWord = word.slice(1);
    const properWord = `${firstLetter.toUpperCase()}${restOfWord}`;
    result.push(properWord);
  }

  return result.join(" ");
}

export function buildSocialUrl(platform: SocialPlatform, raw: string): string {
  const value = raw.trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value; // full URLs still pass through
  return `${SOCIAL_PLATFORMS[platform].baseUrl}${value.replace(/^@/, "")}`;
}
