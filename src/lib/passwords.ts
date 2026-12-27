import { randomInt } from "node:crypto";

// No 0/O, 1/l/i: the password is read from paper and typed by hand
const LETTERS = "abcdefghjkmnpqrstuvwxyz23456789";
const LENGTH = 10;

export const createTemporaryPassword = () => {
  const chars = Array.from(
    { length: LENGTH },
    () => LETTERS[randomInt(LETTERS.length)],
  );

  return `${chars.slice(0, 5).join("")}-${chars.slice(5).join("")}`;
};

export const MIN_PASSWORD_LENGTH = 8;
