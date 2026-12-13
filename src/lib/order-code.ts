import crypto from "node:crypto";

const ORDER_CODE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const ORDER_CODE_LENGTH = 10;

export function generateOrderCode(): string {
  const bytes = crypto.randomBytes(ORDER_CODE_LENGTH);
  let suffix = "";
  for (let i = 0; i < ORDER_CODE_LENGTH; i++) {
    suffix += ORDER_CODE_ALPHABET[bytes[i] % ORDER_CODE_ALPHABET.length];
  }
  return `YI-${suffix}`;
}
