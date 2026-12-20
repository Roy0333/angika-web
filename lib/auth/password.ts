import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

export function hashPassword(password: string) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

/**
 * Valid bcrypt hash of a random string. Compared against when an email is unknown,
 * so response time doesn't reveal which emails have accounts.
 */
export const DUMMY_HASH = "$2b$12$2eIUQqQGXxzxRGXZLkyaKejvmKeNhENJIyAD6qIPw1Dp4fIO5LAOy";
